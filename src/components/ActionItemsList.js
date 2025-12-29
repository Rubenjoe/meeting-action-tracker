import React from 'react';
import { Plus, RefreshCw, Loader } from 'lucide-react';
import ActionItemCard from './ActionItemCard';
import AddTaskForm from './AddTaskForm';

function ActionItemsList({
    actionItems,
    loading,
    showAddForm,
    setShowAddForm,
    newTask,
    setNewTask,
    onAddTask,
    onRefresh,
    editingId,
    editForm,
    setEditForm,
    onStartEdit,
    onCancelEdit,
    onSaveEdit,
    onMarkDone
}) {
    const [isRefreshing, setIsRefreshing] = React.useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await onRefresh();
        setTimeout(() => setIsRefreshing(false), 800);
    };

    const pendingCount = actionItems.filter(item => item.status === 'pending').length;
    const completedCount = actionItems.filter(item => item.status === 'done').length;

    return (
        <div className="view-section">
            <div className="section-header">
                <h2 className="section-title">✅ Action Items</h2>

                <div className="action-buttons">
                    <button
                        className="icon-btn refresh-btn"
                        onClick={handleRefresh}
                        disabled={isRefreshing || loading}
                    >
                        <RefreshCw className={`btn-icon ${isRefreshing ? 'spinning' : ''}`} strokeWidth={3} />
                    </button>
                    <button className="secondary-btn" onClick={() => setShowAddForm(!showAddForm)}>
                        <Plus className="btn-icon" strokeWidth={3} />
                        <span>Add Task</span>
                    </button>
                </div>
            </div>

            <div className="summary-cards">
                <div className="summary-card pending-card">
                    <span className="summary-emoji">📝</span>
                    <span className="summary-number">{pendingCount}</span>
                    <span className="summary-label">Pending</span>
                </div>

                <div className="summary-card completed-card">
                    <span className="summary-emoji">✅</span>
                    <span className="summary-number">{completedCount}</span>
                    <span className="summary-label">Completed</span>
                </div>
            </div>

            {showAddForm && (
                <AddTaskForm
                    newTask={newTask}
                    setNewTask={setNewTask}
                    onAdd={onAddTask}
                    onCancel={() => setShowAddForm(false)}
                    loading={loading}
                />
            )}

            {loading && !isRefreshing ? (
                <div className="loading-card">
                    <Loader className="loading-spinner" strokeWidth={3} />
                    <p className="loading-text">Loading action items...</p>
                </div>
            ) : actionItems.length === 0 ? (
                <div className="empty-state-card">
                    <span className="empty-emoji">📭</span>
                    <h3 className="empty-title">No action items yet</h3>
                    <p className="empty-text">
                        Upload a meeting transcript to automatically extract action items,
                        or click "Add Task" to create one manually.
                    </p>
                </div>
            ) : (
                <div className="action-items-list">
                    {actionItems.map(item => (
                        <ActionItemCard
                            key={item.id}
                            item={item}
                            isEditing={editingId === item.id}
                            editForm={editForm}
                            setEditForm={setEditForm}
                            onStartEdit={onStartEdit}
                            onCancelEdit={onCancelEdit}
                            onSaveEdit={onSaveEdit}
                            onMarkDone={onMarkDone}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ActionItemsList;