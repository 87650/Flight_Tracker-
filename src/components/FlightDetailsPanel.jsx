import React from 'react';
import useAppStore from '../store/appStore';
import { formatAltitude, formatSpeed, formatHeading, getCardinalDirection } from '../utils/helpers';
import './FlightDetailsPanel.css';

function FlightDetailsPanel() {
    const { selectedAircraft, setSelectedAircraft } = useAppStore();

    if (!selectedAircraft) return null;

    const handleClose = () => {
        setSelectedAircraft(null);
    };

    return (
        <div className="flight-details-panel glass-card slide-in-right">
            <div className="panel-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path
                            d="M16 4L4 12L16 16L28 12L16 4Z"
                            fill="url(#gradient1)"
                        />
                        <path
                            d="M4 20L16 24L28 20V12L16 16L4 12V20Z"
                            fill="url(#gradient2)"
                            opacity="0.7"
                        />
                        <defs>
                            <linearGradient id="gradient1" x1="4" y1="4" x2="28" y2="16">
                                <stop stopColor="#00d9ff" />
                                <stop offset="1" stopColor="#4c6fff" />
                            </linearGradient>
                            <linearGradient id="gradient2" x1="4" y1="12" x2="28" y2="24">
                                <stop stopColor="#4c6fff" />
                                <stop offset="1" stopColor="#9333ea" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <h2>Flight Details</h2>
                </div>
                <button className="close-button" onClick={handleClose}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>
            </div>

            <div className="panel-content">
                <div className="detail-section">
                    <div className="detail-item highlight">
                        <div className="detail-label">Callsign</div>
                        <div className="detail-value">
                            {selectedAircraft.callsign || 'N/A'}
                        </div>
                    </div>
                </div>

                <div className="detail-section">
                    <div className="detail-item">
                        <div className="detail-label">ICAO24</div>
                        <div className="detail-value">{selectedAircraft.icao24}</div>
                    </div>
                    <div className="detail-item">
                        <div className="detail-label">Country</div>
                        <div className="detail-value">{selectedAircraft.origin_country}</div>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="detail-section">
                    <h3>Position</h3>
                    <div className="detail-grid">
                        <div className="detail-item">
                            <div className="detail-label">Latitude</div>
                            <div className="detail-value">
                                {selectedAircraft.latitude?.toFixed(4)}°
                            </div>
                        </div>
                        <div className="detail-item">
                            <div className="detail-label">Longitude</div>
                            <div className="detail-value">
                                {selectedAircraft.longitude?.toFixed(4)}°
                            </div>
                        </div>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="detail-section">
                    <h3>Flight Data</h3>
                    <div className="detail-grid">
                        <div className="detail-item">
                            <div className="detail-label">Altitude</div>
                            <div className="detail-value accent">
                                {formatAltitude(selectedAircraft.altitude)}
                            </div>
                        </div>
                        <div className="detail-item">
                            <div className="detail-label">Speed</div>
                            <div className="detail-value accent">
                                {formatSpeed(selectedAircraft.velocity)}
                            </div>
                        </div>
                        <div className="detail-item">
                            <div className="detail-label">Heading</div>
                            <div className="detail-value">
                                {formatHeading(selectedAircraft.heading)}
                                <span className="cardinal">
                                    {getCardinalDirection(selectedAircraft.heading)}
                                </span>
                            </div>
                        </div>
                        <div className="detail-item">
                            <div className="detail-label">Vertical Rate</div>
                            <div className="detail-value">
                                {selectedAircraft.vertical_rate
                                    ? `${selectedAircraft.vertical_rate > 0 ? '↑' : '↓'} ${Math.abs(selectedAircraft.vertical_rate).toFixed(1)} m/s`
                                    : 'N/A'
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FlightDetailsPanel;
