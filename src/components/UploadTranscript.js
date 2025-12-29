import React from 'react';
import { Save, Loader } from 'lucide-react';

function UploadTranscript({ transcript, setTranscript, loading, onSubmit, disabled }) {
    return (
        <div className="view-section">
            <h2 className="section-title">📝 Upload Transcript</h2>

            {disabled && (
                <div className="warning-card">
                    <span className="warning-emoji">⚠️</span>
                    <p className="warning-text">Supabase is not configured. Please set up your connection first.</p>
                </div>
            )}

            <div className="upload-form">
                <div className="textarea-card">
                    <textarea
                        className="transcript-input"
                        value={transcript}
                        onChange={(e) => setTranscript(e.target.value)}
                        placeholder="Paste your meeting transcript here...&#10;&#10;Example:&#10;Meeting Notes - Dec 29, 2025&#10;Attendees: Sarah, Mike, Alex&#10;&#10;Action items discussed:&#10;- Sarah will review Q4 budget by Friday&#10;- Mike to schedule engineering meeting next week&#10;- Alex will update documentation"
                        rows={15}
                        disabled={loading || disabled}
                    />
                </div>

                <button
                    className="primary-btn"
                    onClick={onSubmit}
                    disabled={!transcript.trim() || loading || disabled}
                >
                    {loading ? (
                        <>
                            <Loader className="btn-icon spinning" strokeWidth={3} />
                            <span>Processing...</span>
                        </>
                    ) : (
                        <>
                            <Save className="btn-icon" strokeWidth={3} />
                            <span>Process Transcript</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

export default UploadTranscript;
