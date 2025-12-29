import React from 'react';
import { Calendar, User, CheckCircle, Edit2, Save, X } from 'lucide-react';

function ActionItemCard({
    item,
    isEditing,
    editForm,
    setEditForm,
    onStartEdit,
    onCancelEdit,
    onSaveEdit,
    onMarkDone
}) {
    const getStatusColor = () => {
        switch (item.status) {
            case 'done':
                return 'status-done';
            case 'overdue':
                return 'status-overdue';
            case 'pending':
                return 'status-pending';
            default:
                return 'status-pending';
        }
    };

    const getStatusLabel = () => {
        switch (item.status) {
            case 'done':
                return 'Done';
            case 'overdue':
                return 'Overdue';
            case 'pending':
                return 'Pending';
            default:
                return 'Pending';
        }
    };

    if (isEditing) {
        return (
            <div className="action-item-card editing-card">
                <div className="edit-form">
                    <div className="form-group">
                        <label className="form-label">Task Description</label>
                        <textarea
                            className="form-textarea"
                            value={editForm.task_text}
                            onChange={(e) => setEditForm({ ...editForm, task_text: e.target.value })}
                            rows={3}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Owner</label>
                            <input
                                type="text"
                                className="form-input"
                                value={editForm.owner_name}
                                onChange={(e) => setEditForm({ ...editForm, owner_name: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Due Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={editForm.due_date}
                                onChange={(e) => setEditForm({ ...editForm, due_date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="edit-actions">
                        <button className="cancel-btn" onClick={onCancelEdit}>
                            <X strokeWidth={3} />
                            <span>Cancel</span>
                        </button>
                        <button className="save-btn" onClick={() => onSaveEdit(item.id)}>
                            <Save strokeWidth={3} />
                            <span>Save</span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`action-item-card ${getStatusColor()}`}>
            <div className="item-header">
                <p className="item-description">{item.task_text}</p>
                <span className={`status-badge ${getStatusColor()}`}>
                    {getStatusLabel()}
                </span>
            </div>

            <div className="item-details">
                <div className="detail-item">
                    <User className="detail-icon" strokeWidth={3} />
                    <span className="detail-label">Owner:</span>
                    <span className="detail-value">{item.owner_name}</span>
                </div>

                {item.due_date && (
                    <div className="detail-item">
                        <Calendar className="detail-icon" strokeWidth={3} />
                        <span className="detail-label">Due:</span>
                        <span className="detail-value">
                            {new Date(item.due_date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                            })}
                        </span>
                    </div>
                )}
            </div>

            <div className="item-actions">
                {item.status !== 'done' && (
                    <button
                        className="mark-done-btn"
                        onClick={() => onMarkDone(item.id)}
                    >
                        <CheckCircle className="btn-icon" strokeWidth={3} />
                        <span>Mark Done</span>
                    </button>
                )}

                <button
                    className="edit-btn"
                    onClick={() => onStartEdit(item)}
                >
                    <Edit2 className="btn-icon" strokeWidth={3} />
                    <span>Edit</span>
                </button>
            </div>
        </div>
    );
}

export default ActionItemCard;
