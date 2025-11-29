import React, { useState, useEffect } from 'react';
import { MeetingService } from '../services/MeetingService.js';

export default function MeetingManager({ user, userSysId }) {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [error, setError] = useState(null);

  const meetingService = new MeetingService();

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await meetingService.list();
      setMeetings(data);
    } catch (error) {
      console.error('Error loading meetings:', error);
      setError('Failed to load meetings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      // Add organizer if not set
      if (!formData.organizer && userSysId) {
        formData.organizer = userSysId;
      }

      if (editingMeeting) {
        const sysId = typeof editingMeeting.sys_id === 'object' ? 
          editingMeeting.sys_id.value : editingMeeting.sys_id;
        await meetingService.update(sysId, formData);
        showNotification('Meeting updated successfully!', 'success');
      } else {
        await meetingService.create(formData);
        showNotification('Meeting created successfully!', 'success');
      }
      
      setShowForm(false);
      setEditingMeeting(null);
      loadMeetings();
    } catch (error) {
      console.error('Error saving meeting:', error);
      showNotification('Failed to save meeting. Please try again.', 'error');
    }
  };

  const handleEdit = (meeting) => {
    setEditingMeeting(meeting);
    setShowForm(true);
  };

  const handleDelete = async (meeting) => {
    if (window.confirm('Are you sure you want to delete this meeting? This action cannot be undone.')) {
      try {
        const sysId = typeof meeting.sys_id === 'object' ? 
          meeting.sys_id.value : meeting.sys_id;
        await meetingService.delete(sysId);
        showNotification('Meeting deleted successfully!', 'success');
        loadMeetings();
      } catch (error) {
        console.error('Error deleting meeting:', error);
        showNotification('Failed to delete meeting. Please try again.', 'error');
      }
    }
  };

  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
        <span class="notification-message">${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      notification.style.opacity = '0';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">
          <h2>Loading Meetings...</h2>
          <p>Fetching meeting data</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Error Loading Meetings</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadMeetings}>
          🔄 Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="meeting-manager fade-in">
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1>📅 Meeting Management</h1>
            <p>Create, organize, and track all your meetings in one place</p>
          </div>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => {
              setEditingMeeting(null);
              setShowForm(true);
            }}
          >
            ➕ New Meeting
          </button>
        </div>
      </div>

      {meetings.length === 0 ? (
        <div className="empty-state-container">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h2>No Meetings Yet</h2>
            <p>Start organizing your team by creating your first meeting!</p>
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => setShowForm(true)}
            >
              🚀 Create First Meeting
            </button>
          </div>
        </div>
      ) : (
        <div className="meetings-grid">
          {meetings.map(meeting => {
            const title = typeof meeting.title === 'object' ? 
              meeting.title.display_value : meeting.title;
            const status = typeof meeting.status === 'object' ? 
              meeting.status.display_value : meeting.status;
            const statusValue = typeof meeting.status === 'object' ? 
              meeting.status.value : meeting.status;
            const organizer = typeof meeting.organizer === 'object' ? 
              meeting.organizer.display_value : meeting.organizer;
            const meetingDate = typeof meeting.meeting_date === 'object' ? 
              meeting.meeting_date.display_value : meeting.meeting_date;
            const location = typeof meeting.location === 'object' ? 
              meeting.location.display_value : meeting.location;
            const meetingType = typeof meeting.meeting_type === 'object' ? 
              meeting.meeting_type.display_value : meeting.meeting_type;

            const getStatusColor = (status) => {
              switch (status) {
                case 'completed': return 'success';
                case 'in_progress': return 'warning';
                case 'cancelled': return 'error';
                default: return 'primary';
              }
            };

            return (
              <div key={meeting.sys_id.value || meeting.sys_id} className="card meeting-card">
                <div className="card-header">
                  <div className="meeting-header">
                    <h3 className="card-title">{title || 'Untitled Meeting'}</h3>
                    <span className={`badge badge-${getStatusColor(statusValue)}`}>
                      {status || 'Planned'}
                    </span>
                  </div>
                  {meetingType && (
                    <div className="meeting-type">
                      📋 {meetingType}
                    </div>
                  )}
                </div>
                
                <div className="card-body">
                  <div className="meeting-details">
                    <div className="detail-item">
                      <span className="detail-label">👤 Organizer:</span>
                      <span className="detail-value">{organizer || 'Unknown'}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="detail-label">📅 Date:</span>
                      <span className="detail-value">
                        {meetingDate ? new Date(meetingDate).toLocaleString() : 'No date set'}
                      </span>
                    </div>
                    
                    {location && (
                      <div className="detail-item">
                        <span className="detail-label">📍 Location:</span>
                        <span className="detail-value">{location}</span>
                      </div>
                    )}
                    
                    {meeting.description && (
                      <div className="detail-item description">
                        <span className="detail-label">📝 Description:</span>
                        <span className="detail-value">
                          {typeof meeting.description === 'object' ? 
                            meeting.description.display_value : meeting.description}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="card-footer">
                  <div className="meeting-actions">
                    <button 
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEdit(meeting)}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      className="btn btn-outline btn-sm"
                      onClick={() => handleDelete(meeting)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <MeetingForm 
          meeting={editingMeeting}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingMeeting(null);
          }}
        />
      )}
    </div>
  );
}

function MeetingForm({ meeting, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    meeting_date: '',
    location: '',
    meeting_type: '',
    status: 'planned',
    meeting_notes: '',
    attendees: '',
    duration_minutes: '',
    is_recurring: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (meeting) {
      // Format datetime for input
      const meetingDateTime = typeof meeting.meeting_date === 'object' ? 
        meeting.meeting_date.value : meeting.meeting_date;
      const formattedDateTime = meetingDateTime ? 
        new Date(meetingDateTime).toISOString().slice(0, 16) : '';

      setFormData({
        title: typeof meeting.title === 'object' ? 
          meeting.title.display_value : meeting.title || '',
        description: typeof meeting.description === 'object' ? 
          meeting.description.display_value : meeting.description || '',
        meeting_date: formattedDateTime,
        location: typeof meeting.location === 'object' ? 
          meeting.location.display_value : meeting.location || '',
        meeting_type: typeof meeting.meeting_type === 'object' ? 
          meeting.meeting_type.value : meeting.meeting_type || '',
        status: typeof meeting.status === 'object' ? 
          meeting.status.value : meeting.status || 'planned',
        meeting_notes: typeof meeting.meeting_notes === 'object' ? 
          meeting.meeting_notes.display_value : meeting.meeting_notes || '',
        attendees: typeof meeting.attendees === 'object' ? 
          meeting.attendees.display_value : meeting.attendees || '',
        duration_minutes: meeting.duration_minutes || '',
        is_recurring: meeting.is_recurring === 'true' || meeting.is_recurring === true
      });
    }
  }, [meeting]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Please enter a meeting title');
      return;
    }

    if (!formData.meeting_date) {
      alert('Please select a meeting date and time');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <div className="card-header">
          <div className="modal-header">
            <h2 className="card-title">
              {meeting ? '✏️ Edit Meeting' : '➕ New Meeting'}
            </h2>
            <button 
              className="close-button"
              onClick={onCancel}
              type="button"
            >
              ✕
            </button>
          </div>
        </div>
        
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Meeting Title *</label>
              <input
                type="text"
                className="form-input"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter meeting title"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-input form-textarea"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe the purpose and agenda of the meeting"
                rows="3"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Date & Time *</label>
                <input
                  type="datetime-local"
                  className="form-input"
                  value={formData.meeting_date}
                  onChange={(e) => handleInputChange('meeting_date', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Duration (Minutes)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.duration_minutes}
                  onChange={(e) => handleInputChange('duration_minutes', e.target.value)}
                  placeholder="60"
                  min="15"
                  max="480"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Conference room, virtual link, etc."
                />
              </div>

              <div className="form-group">
                <label className="form-label">Meeting Type</label>
                <select
                  className="form-input form-select"
                  value={formData.meeting_type}
                  onChange={(e) => handleInputChange('meeting_type', e.target.value)}
                >
                  <option value="">Select type</option>
                  <option value="planning">Planning</option>
                  <option value="review">Review</option>
                  <option value="standup">Daily Standup</option>
                  <option value="retrospective">Retrospective</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-input form-select"
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                >
                  <option value="planned">Planned</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="form-group">
                <div className="checkbox-wrapper">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.is_recurring}
                      onChange={(e) => handleInputChange('is_recurring', e.target.checked)}
                    />
                    <span>Recurring Meeting</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Attendees</label>
              <textarea
                className="form-input"
                value={formData.attendees}
                onChange={(e) => handleInputChange('attendees', e.target.value)}
                placeholder="List attendees (comma separated)"
                rows="2"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Meeting Notes</label>
              <textarea
                className="form-input form-textarea"
                value={formData.meeting_notes}
                onChange={(e) => handleInputChange('meeting_notes', e.target.value)}
                placeholder="Add any additional notes or agenda items"
                rows="4"
              />
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn btn-outline" 
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>🔄 {meeting ? 'Updating...' : 'Creating...'}</>
                ) : (
                  <>{meeting ? '💾 Update Meeting' : '🚀 Create Meeting'}</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// Enhanced styles
const styles = `
.meeting-manager {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: var(--space-8);
  padding: var(--space-6);
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-6);
}

.header-content h1 {
  font-size: 2rem;
  font-weight: 800;
  color: white;
  margin-bottom: var(--space-2);
}

.header-content p {
  color: var(--gray-300);
  font-size: 1rem;
}

.empty-state-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.empty-state {
  text-align: center;
  padding: var(--space-10);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: var(--space-6);
  opacity: 0.7;
}

.empty-state h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: var(--space-4);
}

.empty-state p {
  color: var(--gray-400);
  margin-bottom: var(--space-6);
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.meetings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: var(--space-6);
}

.meeting-card {
  transition: all var(--transition-normal);
}

.meeting-card:hover {
  transform: translateY(-4px);
}

.meeting-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-4);
}

.meeting-type {
  font-size: 0.875rem;
  color: var(--gray-400);
  margin-top: var(--space-2);
}

.meeting-details {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.detail-item {
  display: flex;
  gap: var(--space-2);
  align-items: flex-start;
}

.detail-item.description {
  flex-direction: column;
  gap: var(--space-1);
}

.detail-label {
  font-weight: 600;
  color: var(--gray-300);
  min-width: 90px;
  flex-shrink: 0;
}

.detail-value {
  color: white;
  word-break: break-word;
}

.meeting-actions {
  display: flex;
  gap: var(--space-3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.close-button {
  background: none;
  border: none;
  color: var(--gray-400);
  font-size: 1.5rem;
  cursor: pointer;
  padding: var(--space-2);
  border-radius: 4px;
  transition: all var(--transition-fast);
}

.close-button:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  height: 100%;
  padding-top: var(--space-6);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  font-weight: 500;
  color: var(--gray-200);
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: var(--primary-500);
}

.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: var(--space-4) var(--space-6);
  border-radius: 12px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 10000;
  transform: translateX(100%);
  opacity: 0;
  transition: all 0.3s ease-out;
  max-width: 350px;
  box-shadow: var(--shadow-xl);
  animation: slideIn 0.3s ease-out forwards;
}

@keyframes slideIn {
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.notification-success {
  background: rgba(16, 185, 129, 0.2);
  border-color: rgba(16, 185, 129, 0.4);
}

.notification-error {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.4);
}

.notification-content {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.notification-message {
  color: white;
  font-weight: 500;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }
  
  .meetings-grid {
    grid-template-columns: 1fr;
  }
  
  .grid-cols-2 {
    grid-template-columns: 1fr;
  }
  
  .meeting-header {
    flex-direction: column;
    align-items: stretch;
    text-align: left;
  }
  
  .detail-item {
    flex-direction: column;
    gap: var(--space-1);
  }
  
  .detail-label {
    min-width: auto;
  }
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const existingStyle = document.querySelector('#meeting-manager-styles');
  if (!existingStyle) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'meeting-manager-styles';
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }
}