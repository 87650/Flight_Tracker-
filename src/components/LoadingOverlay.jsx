import React from 'react';
import './LoadingOverlay.css';

function LoadingOverlay({ isLoading }) {
    if (!isLoading) return null;

    return (
        <div className="loading-overlay">
            <div className="loading-content">
                <div className="loading-icon">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <path
                            d="M32 8L8 24L32 32L56 24L32 8Z"
                            fill="url(#loadingGradient1)"
                            className="plane-wing"
                        />
                        <path
                            d="M8 40L32 48L56 40V24L32 32L8 24V40Z"
                            fill="url(#loadingGradient2)"
                            opacity="0.7"
                            className="plane-body"
                        />
                        <defs>
                            <linearGradient id="loadingGradient1" x1="8" y1="8" x2="56" y2="32">
                                <stop stopColor="#00d9ff" />
                                <stop offset="1" stopColor="#4c6fff" />
                            </linearGradient>
                            <linearGradient id="loadingGradient2" x1="8" y1="24" x2="56" y2="48">
                                <stop stopColor="#4c6fff" />
                                <stop offset="1" stopColor="#9333ea" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <h2>Loading Flight Data...</h2>
                <div className="loading-bar">
                    <div className="loading-progress"></div>
                </div>
            </div>
        </div>
    );
}

export default LoadingOverlay;
