import React, { useMemo } from 'react';
import useAppStore from '../store/appStore';
import './Header.css';

function Header() {
    const aircraft = useAppStore((state) => state.aircraft);
    const filters = useAppStore((state) => state.filters);
    const showFiltersPanel = useAppStore((state) => state.showFiltersPanel);
    const toggleFiltersPanel = useAppStore((state) => state.toggleFiltersPanel);
    const getFilteredAircraft = useAppStore((state) => state.getFilteredAircraft);

    const filteredCount = useMemo(() => {
        return getFilteredAircraft().length;
    }, [aircraft, filters, getFilteredAircraft]);

    return (
        <header className="header glass-card">
            <div className="header-content">
                <div className="header-left">
                    <div className="logo">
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
                        <h1>SkyTracker</h1>
                    </div>
                </div>

                <div className="header-center">
                    <div className="stats-item">
                        <div className="stats-value">{filteredCount}</div>
                        <div className="stats-label">Aircraft Tracked</div>
                    </div>
                </div>

                <div className="header-right">
                    <button
                        className={`filter-button ${showFiltersPanel ? 'active' : ''}`}
                        onClick={toggleFiltersPanel}
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M3 3h14M3 10h10M3 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        Filters
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
