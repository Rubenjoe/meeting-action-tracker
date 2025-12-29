import React from 'react';

function Header({ isConnected }) {
    return (
        <div className="header-card">
            <div className="header-content">
                <div className="title-section">
                    <h1 className="app-title">📋 Meeting Action Tracker</h1>
                    <p className="app-subtitle">Execution enforcement system</p>
                </div>

                <div className="connection-status">
                    <div className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></div>
                    <span className="status-text">{isConnected ? 'Connected' : 'Disconnected'}</span>
                </div>
            </div>
        </div>
    );
}

export default Header;