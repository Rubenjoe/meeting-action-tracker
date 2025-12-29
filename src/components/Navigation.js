import React from 'react';
import { Upload, CheckSquare } from 'lucide-react';

function Navigation({ view, setView, pendingCount }) {
    return (
        <div className="nav-container">
            <div className="nav-buttons">
                <button
                    className={`nav-btn ${view === 'upload' ? 'active' : ''}`}
                    onClick={() => setView('upload')}
                >
                    <Upload className="nav-icon" strokeWidth={3} />
                    <span>Upload Transcript</span>
                </button>

                <button
                    className={`nav-btn ${view === 'list' ? 'active' : ''}`}
                    onClick={() => setView('list')}
                >
                    <CheckSquare className="nav-icon" strokeWidth={3} />
                    <span>Action Items</span>
                    {pendingCount > 0 && (
                        <span className="badge">{pendingCount}</span>
                    )}
                </button>
            </div>
        </div>
    );
}

export default Navigation;
