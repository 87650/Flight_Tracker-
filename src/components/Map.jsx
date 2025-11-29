import React, { useState, useCallback } from 'react';
import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import useAppStore from '../store/appStore';
import useAircraftData from '../hooks/useAircraftData';
import AircraftLayer from './AircraftLayer';

const INITIAL_VIEW_STATE = {
    longitude: 0,
    latitude: 20,
    zoom: 2,
    pitch: 0,
    bearing: 0
};

// Free MapLibre tile sources
const MAP_STYLE = {
    version: 8,
    sources: {
        'carto-dark': {
            type: 'raster',
            tiles: [
                'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
                'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
                'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
            ],
            tileSize: 256,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        }
    },
    layers: [
        {
            id: 'carto-dark-layer',
            type: 'raster',
            source: 'carto-dark',
            minzoom: 0,
            maxzoom: 22
        }
    ]
};

function MapComponent() {
    const { viewport, setViewport, setSelectedAircraft } = useAppStore();
    const [viewState, setViewState] = useState(viewport || INITIAL_VIEW_STATE);

    // Fetch aircraft data based on viewport
    useAircraftData(viewState);

    const handleMove = useCallback((evt) => {
        const newViewState = evt.viewState;
        setViewState(newViewState);
        setViewport(newViewState);
    }, [setViewport]);

    const handleViewStateChange = useCallback(({ viewState: newViewState }) => {
        setViewState(newViewState);
        setViewport(newViewState);
    }, [setViewport]);

    const handleClick = useCallback((event) => {
        // Clear selection if clicking on map (not on aircraft)
        if (!event.object) {
            setSelectedAircraft(null);
        }
    }, [setSelectedAircraft]);

    return (
        <div className="map-container">
            <Map
                {...viewState}
                onMove={handleMove}
                style={{ width: '100%', height: '100%' }}
                mapStyle={MAP_STYLE}
                maxZoom={20}
                minZoom={1}
                maxPitch={85}
            />
            <AircraftLayer
                viewState={viewState}
                onViewStateChange={handleViewStateChange}
            />
        </div>
    );
}

export default MapComponent;
