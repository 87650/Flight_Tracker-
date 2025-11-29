import { useEffect, useRef } from 'react';
import useAppStore from '../store/appStore';
import openskyApi from '../services/openskyApi';

/**
 * Custom hook to fetch and manage aircraft data
 * Implements position interpolation for smooth animations
 */
const useAircraftData = (viewport) => {
    const { setAircraft, setIsLoading, setError } = useAppStore();
    const previousAircraftRef = useRef(new Map());
    const intervalRef = useRef(null);

    useEffect(() => {
        const fetchAircraft = async () => {
            try {
                // Calculate bounding box from viewport
                const bounds = calculateBounds(viewport);

                // Fetch aircraft data
                const newAircraft = await openskyApi.fetchAircraftInBounds(bounds);

                // Interpolate positions with previous data
                const interpolatedAircraft = interpolateAircraft(
                    newAircraft,
                    previousAircraftRef.current
                );

                // Update store
                setAircraft(interpolatedAircraft);
                setIsLoading(false);
                setError(null);

                // Store current aircraft for next interpolation
                previousAircraftRef.current = new Map(
                    interpolatedAircraft.map(a => [a.icao24, a])
                );

            } catch (error) {
                console.error('Error in useAircraftData:', error);
                setError(error.message);
                setIsLoading(false);
            }
        };

        // Initial fetch
        fetchAircraft();

        // Set up polling interval (10 seconds)
        intervalRef.current = setInterval(fetchAircraft, 10000);

        // Cleanup
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [viewport.longitude, viewport.latitude, viewport.zoom, setAircraft, setIsLoading, setError]);

    return null;
};

/**
 * Calculate bounding box from viewport
 */
function calculateBounds(viewport) {
    const { longitude, latitude, zoom } = viewport;

    // Approximate bounds based on zoom level
    // This is a simplified calculation
    const latRange = 180 / Math.pow(2, zoom);
    const lonRange = 360 / Math.pow(2, zoom);

    return {
        north: Math.min(90, latitude + latRange / 2),
        south: Math.max(-90, latitude - latRange / 2),
        east: Math.min(180, longitude + lonRange / 2),
        west: Math.max(-180, longitude - lonRange / 2)
    };
}

/**
 * Interpolate aircraft positions for smooth animation
 */
function interpolateAircraft(newAircraft, previousAircraft) {
    return newAircraft.map(aircraft => {
        const previous = previousAircraft.get(aircraft.icao24);

        if (!previous) {
            // New aircraft, no interpolation needed
            return {
                ...aircraft,
                previousPosition: {
                    longitude: aircraft.longitude,
                    latitude: aircraft.latitude,
                    altitude: aircraft.altitude
                },
                targetPosition: {
                    longitude: aircraft.longitude,
                    latitude: aircraft.latitude,
                    altitude: aircraft.altitude
                },
                interpolationStart: Date.now()
            };
        }

        // Aircraft exists, set up interpolation
        return {
            ...aircraft,
            previousPosition: {
                longitude: previous.longitude,
                latitude: previous.latitude,
                altitude: previous.altitude
            },
            targetPosition: {
                longitude: aircraft.longitude,
                latitude: aircraft.latitude,
                altitude: aircraft.altitude
            },
            interpolationStart: Date.now()
        };
    });
}

export default useAircraftData;
