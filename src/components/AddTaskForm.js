import React from 'react';
import { Plus, X } from 'lucide-react';

function AddTaskForm({ newTask, setNewTask, onAdd, onCancel, loading }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd();
    };

    return (
        <div className="add-task-card">
            <div className="add-task-header">
                <h3 className="add-task-title">➕ Add New Task</h3>
                <button className="close-icon-btn" onClick={onCancel}>
                    <X strokeWidth={3} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="add-task-form">
                <div className="form-group">
                    <label className="form-label">Task Description</label>
                    <textarea
                        className="form-textarea"
                        value={newTask.task_text}
                        onChange={(e) => setNewTask({ ...newTask, task_text: e.target.value })}
                        placeholder="Enter task description..."
                        rows={3}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Owner</label>
                        <input
                            type="text"
                            className="form-input"
                            value={newTask.owner_name}
                            onChange={(e) => setNewTask({ ...newTask, owner_name: e.target.value })}
                            placeholder="Enter owner name..."
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Due Date (Optional)</label>
                        <input
                            type="date"
                            className="form-input"
                            value={newTask.due_date}
                            onChange={(e) => setNewTask({ ...newTask, due_date: e.target.value })}
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="cancel-btn" onClick={onCancel}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={loading || !newTask.task_text.trim() || !newTask.owner_name.trim()}
                    >
                        <Plus className="btn-icon" strokeWidth={3} />
                        <span>Add Task</span>
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddTaskForm;
