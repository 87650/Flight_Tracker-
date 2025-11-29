import React, { useMemo, useState, useEffect } from 'react';
import { DeckGL } from '@deck.gl/react';
import { ScatterplotLayer } from '@deck.gl/layers';
import useAppStore from '../store/appStore';
import { getInterpolatedPosition, getAltitudeColor } from '../utils/helpers';

function AircraftLayer({ viewState, onViewStateChange }) {
    const { aircraft, setSelectedAircraft, getFilteredAircraft } = useAppStore();
    const [currentTime, setCurrentTime] = useState(Date.now());

    // Animation loop for smooth interpolation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(Date.now());
        }, 50); // Update 20 times per second

        return () => clearInterval(interval);
    }, []);

    const layers = useMemo(() => {
        const filteredAircraft = getFilteredAircraft();

        // Prepare data with interpolated positions
        const aircraftData = filteredAircraft.map(plane => {
            const interpolated = getInterpolatedPosition(plane, currentTime);

            return {
                ...plane,
                position: [interpolated.longitude, interpolated.latitude],
                altitude: interpolated.altitude,
                color: getAltitudeColor(interpolated.altitude)
            };
        });

        return [
            new ScatterplotLayer({
                id: 'aircraft-layer',
                data: aircraftData,
                pickable: true,
                opacity: 0.9,
                stroked: true,
                filled: true,
                radiusScale: 1,
                radiusMinPixels: 5,
                radiusMaxPixels: 15,
                lineWidthMinPixels: 1,
                getPosition: d => d.position,
                getRadius: d => {
                    // Larger dots for higher zoom levels
                    return 100;
                },
                getFillColor: d => d.color,
                getLineColor: [255, 255, 255, 200],
                onClick: (info, event) => {
                    if (info.object) {
                        console.log('Aircraft clicked:', info.object);
                        setSelectedAircraft(info.object);
                        event.stopPropagation();
                    }
                },
                updateTriggers: {
                    getPosition: currentTime,
                    getFillColor: currentTime
                },
                transitions: {
                    getPosition: {
                        duration: 50,
                        easing: t => t
                    }
                }
            })
        ];
    }, [aircraft, currentTime, getFilteredAircraft, setSelectedAircraft]);

    return (
        <DeckGL
            viewState={viewState}
            onViewStateChange={onViewStateChange}
            layers={layers}
            controller={true}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'all'
            }}
            getCursor={({ isHovering }) => isHovering ? 'pointer' : 'grab'}
            getTooltip={({ object }) => object && {
                html: `<div style="padding: 6px 10px; background: rgba(0,0,0,0.9); color: white; border-radius: 6px; font-family: Inter, sans-serif;">
          <strong style="color: #00d9ff;">${object.callsign || 'Unknown'}</strong><br/>
          <span style="font-size: 0.85em; color: #a0aec0;">${object.origin_country}</span>
        </div>`,
                style: {
                    fontSize: '0.9em'
                }
            }}
        />
    );
}

export default AircraftLayer;
