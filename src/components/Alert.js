import React from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

function Alert({ type, message, onClose }) {
    if (!message) return null;

    return (
        <div className={`alert-card ${type === 'error' ? 'alert-error' : 'alert-success'}`}>
            <div className="alert-content">
                {type === 'success' ? (
                    <CheckCircle className="alert-icon" strokeWidth={3} />
                ) : (
                    <AlertCircle className="alert-icon" strokeWidth={3} />
                )}
                <span className="alert-message">{message}</span>
            </div>
            <button className="alert-close" onClick={onClose}>
                <X strokeWidth={3} />
            </button>
        </div>
    );
}

export default Alert;
