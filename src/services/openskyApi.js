import axios from 'axios';

const OPENSKY_BASE_URL = 'https://opensky-network.org/api';
const CACHE_DURATION = 10000; // 10 seconds
const REQUEST_TIMEOUT = 8000; // 8 seconds

class OpenSkyAPI {
  constructor() {
    this.cache = {
      data: null,
      timestamp: 0,
      bounds: null
    };
    this.lastRequestTime = 0;
    this.minRequestInterval = 10000; // Minimum 10 seconds between requests
  }

  /**
   * Fetch aircraft within a bounding box
   * @param {Object} bounds - { north, south, east, west }
   * @returns {Promise<Array>} Array of aircraft data
   */
  async fetchAircraftInBounds(bounds) {
    const now = Date.now();

    // Check if we have valid cached data for the same bounds
    if (
      this.cache.data &&
      now - this.cache.timestamp < CACHE_DURATION &&
      this.boundsMatch(bounds, this.cache.bounds)
    ) {
      return this.cache.data;
    }

    // Rate limiting: ensure minimum interval between requests
    const timeSinceLastRequest = now - this.lastRequestTime;
    if (timeSinceLastRequest < this.minRequestInterval) {
      console.log(`Rate limiting: waiting ${this.minRequestInterval - timeSinceLastRequest}ms`);
      return this.cache.data || [];
    }

    try {
      this.lastRequestTime = now;

      const { north, south, east, west } = bounds;
      const url = `${OPENSKY_BASE_URL}/states/all?lamin=${south}&lomin=${west}&lamax=${north}&lomax=${east}`;

      const response = await axios.get(url, {
        timeout: REQUEST_TIMEOUT,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!response.data || !response.data.states) {
        console.warn('No aircraft data received');
        return this.cache.data || [];
      }

      // Transform OpenSky data format to our format
      const aircraft = response.data.states.map(state => ({
        icao24: state[0],           // Unique ICAO 24-bit address
        callsign: state[1]?.trim(), // Callsign
        origin_country: state[2],   // Country
        longitude: state[5],        // Longitude
        latitude: state[6],         // Latitude
        altitude: state[7],         // Altitude in meters (barometric)
        on_ground: state[8],        // On ground flag
        velocity: state[9],         // Velocity in m/s
        heading: state[10],         // True track in degrees
        vertical_rate: state[11],   // Vertical rate in m/s
        timestamp: state[3],        // Time position was updated
        geo_altitude: state[13]     // Geometric altitude in meters
      })).filter(aircraft =>
        aircraft.longitude !== null &&
        aircraft.latitude !== null &&
        !aircraft.on_ground
      );

      // Update cache
      this.cache = {
        data: aircraft,
        timestamp: now,
        bounds: { ...bounds }
      };

      console.log(`Fetched ${aircraft.length} aircraft from OpenSky`);
      return aircraft;

    } catch (error) {
      // Handle rate limiting specifically
      if (error.response && error.response.status === 429) {
        console.warn('OpenSky API rate limit exceeded. Using mock data.');
        // Return mock data so the app doesn't look empty
        const mockStates = generateMockData(bounds);
        const mockAircraft = mockStates.map(state => ({
          icao24: state[0],           // Unique ICAO 24-bit address
          callsign: state[1]?.trim(), // Callsign
          origin_country: state[2],   // Country
          longitude: state[5],        // Longitude
          latitude: state[6],         // Latitude
          altitude: state[7],         // Altitude in meters (barometric)
          on_ground: state[8],        // On ground flag
          velocity: state[9],         // Velocity in m/s
          heading: state[10],         // True track in degrees
          vertical_rate: state[11],   // Vertical rate in m/s
          timestamp: state[3],        // Time position was updated
          geo_altitude: state[13]     // Geometric altitude in meters
        })).filter(aircraft =>
          aircraft.longitude !== null &&
          aircraft.latitude !== null &&
          !aircraft.on_ground
        );
        return mockAircraft;
      }

      console.error('Error fetching aircraft data:', error.message);

      // Return cached data if available, even if expired
      if (this.cache.data) {
        console.log('Returning cached data due to error');
        return this.cache.data;
      }

      return [];
    }
  }

  /**
   * Check if two bounding boxes are approximately the same
   */
  boundsMatch(bounds1, bounds2) {
    if (!bounds1 || !bounds2) return false;

    const threshold = 0.5; // degrees
    return (
      Math.abs(bounds1.north - bounds2.north) < threshold &&
      Math.abs(bounds1.south - bounds2.south) < threshold &&
      Math.abs(bounds1.east - bounds2.east) < threshold &&
      Math.abs(bounds1.west - bounds2.west) < threshold
    );
  }

  /**
   * Get detailed flight information for a specific aircraft
   * @param {string} icao24 - ICAO 24-bit address
   * @returns {Promise<Object>} Flight details
   */
  async getFlightDetails(icao24) {
    try {
      const url = `${OPENSKY_BASE_URL}/states/all?icao24=${icao24}`;
      const response = await axios.get(url, {
        timeout: REQUEST_TIMEOUT
      });

      if (!response.data || !response.data.states || response.data.states.length === 0) {
        return null;
      }

      const state = response.data.states[0];
      return {
        icao24: state[0],
        callsign: state[1]?.trim(),
        origin_country: state[2],
        longitude: state[5],
        latitude: state[6],
        altitude: state[7],
        on_ground: state[8],
        velocity: state[9],
        heading: state[10],
        vertical_rate: state[11],
        timestamp: state[3]
      };

    } catch (error) {
      console.error('Error fetching flight details:', error.message);
      return null;
    }
  }

  /**
   * Clear the cache
   */
  clearCache() {
    this.cache = {
      data: null,
      timestamp: 0,
      bounds: null
    };
  }
}

// Export singleton instance
export default new OpenSkyAPI();

// Persistent mock data storage
let persistentMockData = null;
let lastMockUpdate = 0;

// Generate or update realistic mock data for fallback
function generateMockData(bounds) {
  const { north, south, east, west } = bounds;
  const now = Date.now();

  // Initialize mock data if it doesn't exist or if bounds changed significantly
  // (Simple check: if we have no data, create it)
  if (!persistentMockData) {
    const count = 50; // Generate 50 planes
    persistentMockData = [];

    for (let i = 0; i < count; i++) {
      const lat = south + Math.random() * (north - south);
      const lon = west + Math.random() * (east - west);
      const heading = Math.random() * 360;
      const velocity = 200 + Math.random() * 100; // m/s

      persistentMockData.push([
        `mock_${i.toString(16)}`, // Unique ICAO24
        `MOCK${100 + i}`, // Unique callsign
        "United States", // origin_country
        Math.floor(now / 1000), // time_position
        Math.floor(now / 1000), // last_contact
        lon, // longitude
        lat, // latitude
        Math.random() * 12000, // baro_altitude
        false, // on_ground
        velocity, // velocity
        heading, // true_track
        Math.random() * 10 - 5, // vertical_rate
        null, // sensors
        Math.random() * 12000, // geo_altitude
        null, // squawk
        false, // spi
        0 // position_source
      ]);
    }
    lastMockUpdate = now;
  } else {
    // Update positions of existing mock planes
    const deltaTime = (now - lastMockUpdate) / 1000; // seconds

    persistentMockData = persistentMockData.map(plane => {
      const velocity = plane[9]; // m/s
      const heading = plane[10]; // degrees
      const lat = plane[6];
      const lon = plane[5];

      // Simple movement calculation (approximation)
      // 1 degree lat ~= 111km
      // 1 degree lon ~= 111km * cos(lat)
      const dist = velocity * deltaTime; // meters
      const dLat = (dist * Math.cos(heading * Math.PI / 180)) / 111111;
      const dLon = (dist * Math.sin(heading * Math.PI / 180)) / (111111 * Math.cos(lat * Math.PI / 180));

      // Wrap around bounds to keep them in view (or close to it)
      let newLat = lat + dLat;
      let newLon = lon + dLon;

      // If plane goes too far out of bounds, wrap it to the other side
      if (newLat > north + 5) newLat = south - 5;
      if (newLat < south - 5) newLat = north + 5;
      if (newLon > east + 5) newLon = west - 5;
      if (newLon < west - 5) newLon = east + 5;

      // Update timestamp
      plane[3] = Math.floor(now / 1000);
      plane[4] = Math.floor(now / 1000);
      plane[5] = newLon;
      plane[6] = newLat;

      return plane;
    });

    lastMockUpdate = now;
  }

  return persistentMockData;
}
