import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Alert from './components/Alert';
import UploadTranscript from './components/UploadTranscript';
import ActionItemsList from './components/ActionItemsList';
import { supabaseRequest, isSupabaseConfigured } from './utils/supabase';
import './styles/cartoon.css';

const PIPEDREAM_WEBHOOK_URL = 'https://rubenjoe.app.n8n.cloud/webhook-test/0d9ec342-1684-40d3-bbd7-72497b7f4db1';

function App() {
  // State
  const [view, setView] = useState('list');
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionItems, setActionItems] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ task_text: '', owner_name: '', due_date: '' });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({ task_text: '', owner_name: '', due_date: '' });

  // Load action items on mount and when switching to list view
  useEffect(() => {
    if (view === 'list') {
      loadActionItems();
    }
  }, [view]);

  // Load action items from Supabase
  const loadActionItems = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await supabaseRequest('action_items?select=*&order=created_at.desc');
      setActionItems(data);
    } catch (err) {
      setError('Failed to load action items: ' + err.message);
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle transcript submission
  const handleSubmit = async () => {
    if (!transcript.trim()) {
      setError('Please paste a transcript');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      // Step 1: Save transcript to Supabase
      const meetingData = await supabaseRequest('meetings', {
        method: 'POST',
        body: JSON.stringify({
          transcript_text: transcript
        })
      });

      console.log('Meeting saved:', meetingData);

      // Step 2: Trigger n8n workflow for AI extraction
      try {
        const pipedreamResponse = await fetch(PIPEDREAM_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            meeting_id: meetingData[0].id,
            transcript: transcript
          })
        });

        if (!pipedreamResponse.ok) {
          console.error('n8n error:', await pipedreamResponse.text());
        } else {
          console.log('AI processing triggered successfully');
        }
      } catch (pipedreamError) {
        console.error('Failed to trigger AI processing:', pipedreamError);
      }

      setTranscript('');
      setSuccessMessage('Transcript saved! AI is extracting action items...');

      // Switch to list view after 3 seconds and refresh
      setTimeout(() => {
        setView('list');
        setSuccessMessage('');
        loadActionItems();
      }, 3000);

    } catch (err) {
      setError('Failed to save transcript: ' + err.message);
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Mark task as done
  const markAsDone = async (id) => {
    try {
      await supabaseRequest(`action_items?id=eq.${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: 'done'
        })
      });

      setActionItems(prev =>
        prev.map(item => item.id === id ? { ...item, status: 'done' } : item)
      );

      setSuccessMessage('Task marked as done!');
      setTimeout(() => setSuccessMessage(''), 3000);

    } catch (err) {
      setError('Failed to update task: ' + err.message);
      console.error('Update error:', err);
    }
  };

  // Start editing
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      task_text: item.task_text,
      owner_name: item.owner_name,
      due_date: item.due_date || ''
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ task_text: '', owner_name: '', due_date: '' });
  };

  // Save edit
  const saveEdit = async (id) => {
    if (!editForm.task_text.trim() || !editForm.owner_name.trim()) {
      setError('Task and owner are required');
      return;
    }

    try {
      await supabaseRequest(`action_items?id=eq.${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          task_text: editForm.task_text,
          owner_name: editForm.owner_name,
          due_date: editForm.due_date || null
        })
      });

      setActionItems(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, task_text: editForm.task_text, owner_name: editForm.owner_name, due_date: editForm.due_date || null }
            : item
        )
      );

      setEditingId(null);
      setSuccessMessage('Task updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);

    } catch (err) {
      setError('Failed to update task: ' + err.message);
      console.error('Update error:', err);
    }
  };

  // Add manual task
  const addManualTask = async () => {
    if (!newTask.task_text.trim() || !newTask.owner_name.trim()) {
      setError('Task and owner are required');
      return;
    }

    setLoading(true);
    try {
      // Create a placeholder meeting for manual tasks
      const meetingData = await supabaseRequest('meetings', {
        method: 'POST',
        body: JSON.stringify({
          transcript_text: `Manual task: ${newTask.task_text}`
        })
      });

      // Add the task
      const taskData = await supabaseRequest('action_items', {
        method: 'POST',
        body: JSON.stringify({
          meeting_id: meetingData[0].id,
          task_text: newTask.task_text,
          owner_name: newTask.owner_name,
          due_date: newTask.due_date || null,
          status: 'pending'
        })
      });

      // Add to local state
      setActionItems(prev => [taskData[0], ...prev]);

      // Reset form
      setNewTask({ task_text: '', owner_name: '', due_date: '' });
      setShowAddForm(false);
      setSuccessMessage('Task added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);

    } catch (err) {
      setError('Failed to add task: ' + err.message);
      console.error('Add error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cartoon-app">
      <div className="cartoon-background">
        <div className="bg-shape cloud cloud-1">☁️</div>
        <div className="bg-shape cloud cloud-2">☁️</div>
        <div className="bg-shape star star-1">⭐</div>
        <div className="bg-shape star star-2">✨</div>
        <div className="bg-shape circle circle-1"></div>
        <div className="bg-shape circle circle-2"></div>
        <div className="bg-shape triangle triangle-1"></div>
        <div className="bg-shape square square-1"></div>
      </div>

      <div className="cartoon-container">
        <Header isConnected={isSupabaseConfigured()} />
        <Navigation
          view={view}
          setView={setView}
          pendingCount={actionItems.filter(i => i.status === 'pending').length}
        />

        <Alert type="success" message={successMessage} onClose={() => setSuccessMessage('')} />
        <Alert type="error" message={error} onClose={() => setError('')} />

        {view === 'upload' && (
          <UploadTranscript
            transcript={transcript}
            setTranscript={setTranscript}
            loading={loading}
            onSubmit={handleSubmit}
            disabled={!isSupabaseConfigured()}
          />
        )}

        {view === 'list' && (
          <ActionItemsList
            actionItems={actionItems}
            loading={loading}
            showAddForm={showAddForm}
            setShowAddForm={setShowAddForm}
            newTask={newTask}
            setNewTask={setNewTask}
            onAddTask={addManualTask}
            onRefresh={loadActionItems}
            editingId={editingId}
            editForm={editForm}
            setEditForm={setEditForm}
            onStartEdit={startEdit}
            onCancelEdit={cancelEdit}
            onSaveEdit={saveEdit}
            onMarkDone={markAsDone}
          />
        )}
      </div>
    </div>
  );
}

export default App;
