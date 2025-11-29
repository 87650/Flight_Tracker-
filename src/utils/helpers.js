/**
 * Linear interpolation between two values
 */
export function lerp(start, end, t) {
    return start + (end - start) * t;
}

/**
 * Get interpolated position for an aircraft
 * @param {Object} aircraft - Aircraft with previousPosition and targetPosition
 * @param {number} currentTime - Current timestamp
 * @param {number} duration - Interpolation duration (default 10000ms)
 */
export function getInterpolatedPosition(aircraft, currentTime, duration = 10000) {
    if (!aircraft.previousPosition || !aircraft.targetPosition) {
        return {
            longitude: aircraft.longitude,
            latitude: aircraft.latitude,
            altitude: aircraft.altitude
        };
    }

    const elapsed = currentTime - (aircraft.interpolationStart || currentTime);
    const t = Math.min(1, elapsed / duration);

    // Ease-out function for smoother animation
    const eased = 1 - Math.pow(1 - t, 3);

    return {
        longitude: lerp(aircraft.previousPosition.longitude, aircraft.targetPosition.longitude, eased),
        latitude: lerp(aircraft.previousPosition.latitude, aircraft.targetPosition.latitude, eased),
        altitude: lerp(aircraft.previousPosition.altitude, aircraft.targetPosition.altitude, eased)
    };
}

/**
 * Get color based on altitude
 * Low altitude = green, high altitude = red
 */
export function getAltitudeColor(altitude) {
    if (!altitude || altitude <= 0) {
        return [100, 100, 100]; // Gray for ground/unknown
    }

    // Normalize altitude (0-15000m)
    const normalized = Math.min(1, altitude / 15000);

    // Interpolate from green to yellow to red
    if (normalized < 0.5) {
        // Green to yellow
        const t = normalized * 2;
        return [
            Math.round(lerp(34, 255, t)),   // R
            Math.round(lerp(197, 255, t)),  // G
            94                               // B
        ];
    } else {
        // Yellow to red
        const t = (normalized - 0.5) * 2;
        return [
            255,                             // R
            Math.round(lerp(255, 87, t)),   // G
            Math.round(lerp(94, 51, t))     // B
        ];
    }
}

/**
 * Format altitude for display
 */
export function formatAltitude(meters) {
    if (!meters) return 'N/A';
    const feet = Math.round(meters * 3.28084);
    return `${feet.toLocaleString()} ft`;
}

/**
 * Format speed for display
 */
export function formatSpeed(metersPerSecond) {
    if (!metersPerSecond) return 'N/A';
    const knots = Math.round(metersPerSecond * 1.94384);
    return `${knots} kts`;
}

/**
 * Format heading for display
 */
export function formatHeading(degrees) {
    if (degrees === null || degrees === undefined) return 'N/A';
    return `${Math.round(degrees)}°`;
}

/**
 * Get cardinal direction from heading
 */
export function getCardinalDirection(degrees) {
    if (degrees === null || degrees === undefined) return 'N/A';

    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
}
