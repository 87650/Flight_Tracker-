import React from 'react';
import useAppStore from '../store/appStore';
import './FiltersPanel.css';

function FiltersPanel() {
    const { filters, setFilters, showFiltersPanel, toggleFiltersPanel } = useAppStore();

    if (!showFiltersPanel) return null;

    const handleAltitudeChange = (e, type) => {
        const value = parseInt(e.target.value);
        setFilters({
            [type]: value
        });
    };

    const handleSpeedChange = (e, type) => {
        const value = parseInt(e.target.value);
        setFilters({
            [type]: value
        });
    };

    const handleReset = () => {
        setFilters({
            minAltitude: 0,
            maxAltitude: 15000,
            minSpeed: 0,
            maxSpeed: 300,
            showOnGround: false
        });
    };

    return (
        <div className="filters-panel glass-card slide-in-left">
            <div className="panel-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M3 3h14M3 10h10M3 17h6" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <h2>Filters</h2>
                </div>
                <button className="close-button" onClick={toggleFiltersPanel}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>
            </div>

            <div className="panel-content">
                <div className="filter-section">
                    <h3>Altitude Range</h3>
                    <div className="range-inputs">
                        <div className="input-group">
                            <label>Min (meters)</label>
                            <input
                                type="number"
                                value={filters.minAltitude}
                                onChange={(e) => handleAltitudeChange(e, 'minAltitude')}
                                min="0"
                                max={filters.maxAltitude}
                                step="500"
                            />
                        </div>
                        <div className="input-group">
                            <label>Max (meters)</label>
                            <input
                                type="number"
                                value={filters.maxAltitude}
                                onChange={(e) => handleAltitudeChange(e, 'maxAltitude')}
                                min={filters.minAltitude}
                                max="15000"
                                step="500"
                            />
                        </div>
                    </div>
                    <div className="range-display">
                        {filters.minAltitude}m - {filters.maxAltitude}m
                        <span className="range-feet">
                            ({Math.round(filters.minAltitude * 3.28084).toLocaleString()} - {Math.round(filters.maxAltitude * 3.28084).toLocaleString()} ft)
                        </span>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="filter-section">
                    <h3>Speed Range</h3>
                    <div className="range-inputs">
                        <div className="input-group">
                            <label>Min (m/s)</label>
                            <input
                                type="number"
                                value={filters.minSpeed}
                                onChange={(e) => handleSpeedChange(e, 'minSpeed')}
                                min="0"
                                max={filters.maxSpeed}
                                step="10"
                            />
                        </div>
                        <div className="input-group">
                            <label>Max (m/s)</label>
                            <input
                                type="number"
                                value={filters.maxSpeed}
                                onChange={(e) => handleSpeedChange(e, 'maxSpeed')}
                                min={filters.minSpeed}
                                max="300"
                                step="10"
                            />
                        </div>
                    </div>
                    <div className="range-display">
                        {filters.minSpeed}m/s - {filters.maxSpeed}m/s
                        <span className="range-feet">
                            ({Math.round(filters.minSpeed * 1.94384)} - {Math.round(filters.maxSpeed * 1.94384)} kts)
                        </span>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="filter-section">
                    <div className="checkbox-group">
                        <label>
                            <input
                                type="checkbox"
                                checked={filters.showOnGround}
                                onChange={(e) => setFilters({ showOnGround: e.target.checked })}
                            />
                            <span>Show aircraft on ground</span>
                        </label>
                    </div>
                </div>

                <button className="reset-button" onClick={handleReset}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M4 2v6h6M16 18v-6h-6M4 8a8 8 0 0112.95-6.36M16 12a8 8 0 01-12.95 6.36" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                    Reset Filters
                </button>
            </div>
        </div>
    );
}

export default FiltersPanel;
