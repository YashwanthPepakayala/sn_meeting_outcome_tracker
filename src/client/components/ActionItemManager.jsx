import React, { useState, useEffect } from 'react';
import { ActionItemService } from '../services/ActionItemService.js';
import { MeetingService } from '../services/MeetingService.js';
import './ActionItemManager.css';

// Helper functions
const getPriorityColor = (priority) => {
  switch (priority) {
    case 'urgent': return '#ef4444';
    case 'high': return '#f59e0b';
    case 'medium': return '#3b82f6';
    case 'low': return '#10b981';
    default: return '#6b7280';
  }
};

const getPriorityIcon = (priority) => {
  switch (priority) {
    case 'urgent': return '🚨';
    case 'high': return '🔥';
    case 'medium': return '⚡';
    case 'low': return '🟢';
    default: return '📌';
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'not_started': return '⭕';
    case 'in_progress': return '🔄';
    case 'completed': return '✅';
    case 'blocked': return '🚫';
    case 'cancelled': return '❌';
    default: return '📌';
  }
};

function ActionItemForm({ item, meetings, userSysId, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    meeting: '',
    assigned_to: userSysId || '',
    due_date: '',
    priority: 'medium',
    status: 'not_started',
    progress_percentage: 0,
    category: '',
    estimated_hours: '',
    deliverable: '',
    dependencies: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (item) {
      setFormData({
        title: typeof item.title === 'object' ? 
          item.title.display_value : item.title || '',
        description: typeof item.description === 'object' ? 
          item.description.display_value : item.description || '',
        meeting: typeof item.meeting === 'object' ? 
          item.meeting.value : item.meeting || '',
        assigned_to: typeof item.assigned_to === 'object' ? 
          item.assigned_to.value : item.assigned_to || '',
        due_date: typeof item.due_date === 'object' ? 
          item.due_date.value : item.due_date || '',
        priority: typeof item.priority === 'object' ? 
          item.priority.value : item.priority || 'medium',
        status: typeof item.status === 'object' ? 
          item.status.value : item.status || 'not_started',
        progress_percentage: item.progress_percentage || 0,
        category: typeof item.category === 'object' ? 
          item.category.value : item.category || '',
        estimated_hours: item.estimated_hours || '',
        deliverable: typeof item.deliverable === 'object' ? 
          item.deliverable.display_value : item.deliverable || '',
        dependencies: typeof item.dependencies === 'object' ? 
          item.dependencies.display_value : item.dependencies || ''
      });
    }
  }, [item]);

  const validateForm = () => {
    const errors = {};
    
    if (!formData.title.trim()) {
      errors.title = 'Title is required';
    }
    
    if (!formData.meeting) {
      errors.meeting = 'Please select a meeting';
    }
    
    if (!formData.due_date) {
      errors.due_date = 'Due date is required';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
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
    
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal advanced-modal">
        <div className="card-header">
          <div className="modal-header">
            <h2 className="card-title">
              {item ? '✏️ Edit Action Item' : '⚡ Create New Action Item'}
            </h2>
            <button 
              className="close-button"
              onClick={onCancel}
              type="button"
              title="Close form"
            >
              ✕
            </button>
          </div>
        </div>
        
        <div className="card-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-section">
              <h3 className="section-title">📝 Basic Information</h3>
              
              <div className="form-group">
                <label className="form-label">Action Item Title *</label>
                <input
                  type="text"
                  className={`form-input ${validationErrors.title ? 'error' : ''}`}
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter a clear, actionable title"
                  required
                />
                {validationErrors.title && (
                  <div className="field-error">{validationErrors.title}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input form-textarea"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Provide detailed context and requirements"
                  rows="4"
                />
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">🎯 Assignment & Timing</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">Meeting Context *</label>
                  <select
                    className={`form-input form-select ${validationErrors.meeting ? 'error' : ''}`}
                    value={formData.meeting}
                    onChange={(e) => handleInputChange('meeting', e.target.value)}
                    required
                  >
                    <option value="">🏢 Select Meeting</option>
                    {meetings.map(meeting => {
                      const meetingTitle = typeof meeting.title === 'object' ? 
                        meeting.title.display_value : meeting.title;
                      const meetingSysId = typeof meeting.sys_id === 'object' ? 
                        meeting.sys_id.value : meeting.sys_id;
                      const meetingDate = typeof meeting.meeting_date === 'object' ? 
                        meeting.meeting_date.display_value : meeting.meeting_date;
                      
                      return (
                        <option key={meetingSysId} value={meetingSysId}>
                          {meetingTitle || 'Untitled Meeting'} 
                          {meetingDate && ` (${new Date(meetingDate).toLocaleDateString()})`}
                        </option>
                      );
                    })}
                  </select>
                  {validationErrors.meeting && (
                    <div className="field-error">{validationErrors.meeting}</div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Due Date *</label>
                  <input
                    type="date"
                    className={`form-input ${validationErrors.due_date ? 'error' : ''}`}
                    value={formData.due_date}
                    onChange={(e) => handleInputChange('due_date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                  {validationErrors.due_date && (
                    <div className="field-error">{validationErrors.due_date}</div>
                  )}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">⚙️ Properties & Progress</h3>
              
              <div className="grid grid-cols-4 gap-4">
                <div className="form-group">
                  <label className="form-label">Priority Level</label>
                  <select
                    className="form-input form-select"
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                  >
                    <option value="low">🟢 Low</option>
                    <option value="medium">⚡ Medium</option>
                    <option value="high">🔥 High</option>
                    <option value="urgent">🚨 Urgent</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Current Status</label>
                  <select
                    className="form-input form-select"
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                  >
                    <option value="not_started">⭕ Not Started</option>
                    <option value="in_progress">🔄 In Progress</option>
                    <option value="completed">✅ Completed</option>
                    <option value="blocked">🚫 Blocked</option>
                    <option value="cancelled">❌ Cancelled</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Progress %</label>
                  <div className="progress-input-wrapper">
                    <input
                      type="range"
                      className="progress-slider"
                      min="0"
                      max="100"
                      step="5"
                      value={formData.progress_percentage}
                      onChange={(e) => handleInputChange('progress_percentage', parseInt(e.target.value))}
                    />
                    <span className="progress-value">{formData.progress_percentage}%</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Est. Hours</label>
                  <input
                    type="number"
                    className="form-input"
                    min="0"
                    step="0.5"
                    value={formData.estimated_hours}
                    onChange={(e) => handleInputChange('estimated_hours', e.target.value)}
                    placeholder="2.5"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input form-select"
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                >
                  <option value="">📂 Select Category</option>
                  <option value="task">📋 Task</option>
                  <option value="research">🔍 Research</option>
                  <option value="documentation">📚 Documentation</option>
                  <option value="meeting">🏢 Follow-up Meeting</option>
                  <option value="approval">✅ Approval Required</option>
                  <option value="communication">💬 Communication</option>
                </select>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">🎯 Additional Details</h3>
              
              <div className="form-group">
                <label className="form-label">Expected Deliverable</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.deliverable}
                  onChange={(e) => handleInputChange('deliverable', e.target.value)}
                  placeholder="What specific outcome should be delivered?"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Dependencies & Prerequisites</label>
                <textarea
                  className="form-input form-textarea"
                  value={formData.dependencies}
                  onChange={(e) => handleInputChange('dependencies', e.target.value)}
                  placeholder="List any dependencies, prerequisites, or blockers"
                  rows="3"
                />
              </div>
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
                className="btn btn-primary btn-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="btn-spinner"></div>
                    {item ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  <>
                    <span className="btn-icon">{item ? '💾' : '🚀'}</span>
                    {item ? 'Update Action Item' : 'Create Action Item'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ActionItemManager({ user, userSysId }) {
  const [actionItems, setActionItems] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created');
  const [error, setError] = useState(null);

  const actionService = new ActionItemService();
  const meetingService = new MeetingService();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [actions, meetingsData] = await Promise.all([
        actionService.list().catch(err => {
          console.error('Failed to load actions:', err);
          return [];
        }),
        meetingService.list().catch(err => {
          console.error('Failed to load meetings:', err);
          return [];
        })
      ]);
      
      setActionItems(actions);
      setMeetings(meetingsData);
    } catch (error) {
      console.error('Error loading data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredAndSortedItems = () => {
    let filtered = actionItems.filter(item => {
      const status = typeof item.status === 'object' ? item.status.value : item.status;
      const dueDate = typeof item.due_date === 'object' ? item.due_date.value : item.due_date;
      const assignedTo = typeof item.assigned_to === 'object' ? item.assigned_to.value : item.assigned_to;
      const title = typeof item.title === 'object' ? item.title.display_value : item.title;
      const today = new Date().toISOString().split('T')[0];
      
      // Apply filter
      let matchesFilter = true;
      switch (filter) {
        case 'pending':
          matchesFilter = !['completed', 'cancelled'].includes(status);
          break;
        case 'overdue':
          matchesFilter = dueDate && dueDate < today && status !== 'completed';
          break;
        case 'completed':
          matchesFilter = status === 'completed';
          break;
        case 'my-items':
          matchesFilter = assignedTo === userSysId;
          break;
        case 'high-priority':
          const priority = typeof item.priority === 'object' ? item.priority.value : item.priority;
          matchesFilter = ['high', 'urgent'].includes(priority);
          break;
      }
      
      // Apply search
      const matchesSearch = !searchTerm || 
        title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (typeof item.description === 'object' ? 
          item.description.display_value : item.description || '')
          .toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesSearch;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'due_date':
          const aDate = typeof a.due_date === 'object' ? a.due_date.value : a.due_date;
          const bDate = typeof b.due_date === 'object' ? b.due_date.value : b.due_date;
          return new Date(aDate || '9999-12-31') - new Date(bDate || '9999-12-31');
        case 'priority':
          const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
          const aPriority = typeof a.priority === 'object' ? a.priority.value : a.priority;
          const bPriority = typeof b.priority === 'object' ? b.priority.value : b.priority;
          return (priorityOrder[aPriority] || 2) - (priorityOrder[bPriority] || 2);
        case 'progress':
          return (b.progress_percentage || 0) - (a.progress_percentage || 0);
        default: // created
          const aCreated = typeof a.sys_created_on === 'object' ? a.sys_created_on.value : a.sys_created_on;
          const bCreated = typeof b.sys_created_on === 'object' ? b.sys_created_on.value : b.sys_created_on;
          return new Date(bCreated) - new Date(aCreated);
      }
    });

    return filtered;
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingItem) {
        const sysId = typeof editingItem.sys_id === 'object' ? 
          editingItem.sys_id.value : editingItem.sys_id;
        await actionService.update(sysId, formData);
        showNotification('Action item updated successfully! 🎉', 'success');
      } else {
        await actionService.create(formData);
        showNotification('Action item created successfully! 🚀', 'success');
      }
      
      setShowForm(false);
      setEditingItem(null);
      loadData();
    } catch (error) {
      console.error('Error saving action item:', error);
      showNotification('Failed to save action item. Please try again.', 'error');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (item) => {
    const title = typeof item.title === 'object' ? item.title.display_value : item.title;
    if (window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      try {
        const sysId = typeof item.sys_id === 'object' ? 
          item.sys_id.value : item.sys_id;
        await actionService.delete(sysId);
        showNotification('Action item deleted successfully!', 'success');
        loadData();
      } catch (error) {
        console.error('Error deleting action item:', error);
        showNotification('Failed to delete action item. Please try again.', 'error');
      }
    }
  };

  const updateProgress = async (item, newProgress) => {
    try {
      const sysId = typeof item.sys_id === 'object' ? 
        item.sys_id.value : item.sys_id;
      
      let newStatus = 'not_started';
      if (newProgress >= 100) {
        newStatus = 'completed';
      } else if (newProgress > 0) {
        newStatus = 'in_progress';
      }

      await actionService.update(sysId, { 
        progress_percentage: newProgress,
        status: newStatus
      });
      
      showNotification(`Progress updated to ${newProgress}%! 📈`, 'success');
      loadData();
    } catch (error) {
      console.error('Error updating progress:', error);
      showNotification('Failed to update progress.', 'error');
    }
  };

  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-icon">${type === 'success' ? '🎉' : '❌'}</div>
        <span class="notification-message">${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(120%)';
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  };

  const filterOptions = [
    { 
      id: 'all', 
      label: 'All Items', 
      icon: '📋', 
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    { 
      id: 'pending', 
      label: 'Pending', 
      icon: '⚡', 
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    { 
      id: 'overdue', 
      label: 'Overdue', 
      icon: '🚨', 
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    { 
      id: 'completed', 
      label: 'Completed', 
      icon: '✅', 
      color: 'linear-gradient(135deg, #4ecdc4 0%, #56ab2f 100%)'
    },
    { 
      id: 'my-items', 
      label: 'My Items', 
      icon: '👤', 
      color: 'linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)'
    }
  ];

  const getFilterCount = (filterId) => {
    return actionItems.filter(item => {
      const status = typeof item.status === 'object' ? item.status.value : item.status;
      const dueDate = typeof item.due_date === 'object' ? item.due_date.value : item.due_date;
      const assignedTo = typeof item.assigned_to === 'object' ? item.assigned_to.value : item.assigned_to;
      const priority = typeof item.priority === 'object' ? item.priority.value : item.priority;
      const today = new Date().toISOString().split('T')[0];
      
      switch (filterId) {
        case 'all': return true;
        case 'pending': return !['completed', 'cancelled'].includes(status);
        case 'overdue': return dueDate && dueDate < today && status !== 'completed';
        case 'completed': return status === 'completed';
        case 'my-items': return assignedTo === userSysId;
        case 'high-priority': return ['high', 'urgent'].includes(priority);
        default: return false;
      }
    }).length;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">
          <h2>Loading Action Items...</h2>
          <p>Initializing quantum task management system</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Failed to Load Action Items</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>
          🔄 Retry Loading
        </button>
      </div>
    );
  }

  const filteredItems = getFilteredAndSortedItems();

  return (
    <div className="action-item-manager fade-in">
      <div className="manager-header">
        <div className="header-main">
          <h1>⚡ Action Items Command Center</h1>
          <p>Manage, track, and execute all your action items with quantum-level precision and advanced AI insights</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-primary btn-lg create-button"
            onClick={() => {
              setEditingItem(null);
              setShowForm(true);
            }}
          >
            <span className="btn-icon">⚡</span>
            New Action Item
          </button>
        </div>
      </div>

      {/* Enhanced Premium Tab System */}
      <div className="filters-control-panel">
        <div className="premium-tab-system">
          <div className="filter-tabs-container">
            <div className="premium-filter-tabs">
              <div 
                className="tab-slider" 
                style={{
                  left: `${filterOptions.findIndex(option => option.id === filter) * (100 / filterOptions.length)}%`,
                  width: `${100 / filterOptions.length}%`
                }}
              />
              {filterOptions.map(option => {
                const count = getFilterCount(option.id);
                const isActive = filter === option.id;
                
                return (
                  <button
                    key={option.id}
                    className={`filter-tab-premium ${isActive ? 'active' : ''}`}
                    onClick={() => setFilter(option.id)}
                  >
                    <div className="tab-icon-premium">{option.icon}</div>
                    <div className="tab-label-premium">{option.label}</div>
                    <div className="tab-count-premium">{count}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="search-and-sort-premium">
          <div className="search-box-premium">
            <span className="search-icon-premium">🔍</span>
            <input
              type="text"
              className="search-input-premium"
              placeholder="Search action items, descriptions, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="clear-search-premium"
                onClick={() => setSearchTerm('')}
              >
                ✕
              </button>
            )}
          </div>

          <div className="sort-controls-premium">
            <span className="sort-label-premium">Sort by:</span>
            <select
              className="sort-select-premium"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="created">📅 Recent First</option>
              <option value="due_date">⏰ Due Date</option>
              <option value="priority">🔥 Priority</option>
              <option value="progress">📊 Progress</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="results-summary-premium">
        <span className="results-count-premium">
          {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
          {filter !== 'all' && ` in ${filterOptions.find(f => f.id === filter)?.label}`}
          {searchTerm && ` matching "${searchTerm}"`}
        </span>
      </div>

      {filteredItems.length === 0 ? (
        <div className="advanced-empty-state">
          <div className="empty-content">
            <div className="empty-icon">
              {filter === 'all' ? '🚀' : 
               filter === 'completed' ? '🎉' : 
               filter === 'overdue' ? '✨' : '📝'}
            </div>
            <h2>
              {filter === 'all' ? 'Ready to Launch Into Action!' :
               filter === 'completed' ? 'Mission Accomplished!' :
               filter === 'overdue' ? 'Great Time Management!' :
               `No ${filterOptions.find(f => f.id === filter)?.label} Items`}
            </h2>
            <p>
              {filter === 'all' 
                ? 'Create your first action item to start tracking your tasks with our advanced quantum system'
                : filter === 'completed'
                ? 'All your items are complete. Time to create new challenges!'
                : filter === 'overdue'
                ? 'No overdue items - you\'re managing your time with precision!'
                : `No ${filterOptions.find(f => f.id === filter)?.label.toLowerCase()} items found. Try a different filter or search term.`
              }
            </p>
            {filter === 'all' && (
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => setShowForm(true)}
              >
                <span className="btn-icon">🚀</span>
                Create First Action Item
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="action-items-advanced-grid">
          {filteredItems.map(item => {
            const title = typeof item.title === 'object' ? 
              item.title.display_value : item.title;
            const assignedTo = typeof item.assigned_to === 'object' ? 
              item.assigned_to.display_value : item.assigned_to;
            const dueDate = typeof item.due_date === 'object' ? 
              item.due_date.value : item.due_date;
            const dueDateDisplay = typeof item.due_date === 'object' ? 
              item.due_date.display_value : item.due_date;
            const progress = item.progress_percentage || 0;
            const priority = typeof item.priority === 'object' ? 
              item.priority.display_value : item.priority;
            const priorityValue = typeof item.priority === 'object' ? 
              item.priority.value : item.priority;
            const status = typeof item.status === 'object' ? 
              item.status.display_value : item.status;
            const statusValue = typeof item.status === 'object' ? 
              item.status.value : item.status;
            const category = typeof item.category === 'object' ? 
              item.category.display_value : item.category;
            const estimatedHours = item.estimated_hours;

            const today = new Date().toISOString().split('T')[0];
            const isOverdue = dueDate && dueDate < today && statusValue !== 'completed';
            const isDueToday = dueDate === today;
            const isDueSoon = dueDate && dueDate <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] && dueDate > today;

            return (
              <div 
                key={item.sys_id.value || item.sys_id} 
                className={`advanced-action-card ${
                  isOverdue ? 'overdue' : 
                  isDueToday ? 'due-today' : 
                  isDueSoon ? 'due-soon' : ''
                }`}
              >
                <div className="card-priority-indicator" 
                     style={{ backgroundColor: getPriorityColor(priorityValue) }}></div>
                
                <div className="card-header-advanced">
                  <div className="card-title-section">
                    <h3 className="advanced-title">{title || 'Untitled Action Item'}</h3>
                    {category && (
                      <span className="category-tag">📂 {category}</span>
                    )}
                  </div>
                  <div className="status-badges">
                    <span className={`status-pill status-${statusValue?.replace('_', '-')}`}>
                      {getStatusIcon(statusValue)} {status || 'Not Started'}
                    </span>
                    <span 
                      className="priority-pill"
                      style={{ backgroundColor: getPriorityColor(priorityValue) }}
                    >
                      {getPriorityIcon(priorityValue)} {priority || 'Medium'}
                    </span>
                  </div>
                </div>

                <div className="card-body-advanced">
                  <div className="item-metadata">
                    <div className="meta-row">
                      <span className="meta-label">👤 Assigned:</span>
                      <span className="meta-value">{assignedTo || 'Unassigned'}</span>
                    </div>
                    
                    <div className="meta-row">
                      <span className="meta-label">📅 Due:</span>
                      <span className={`meta-value ${isOverdue ? 'overdue' : isDueToday ? 'due-today' : isDueSoon ? 'due-soon' : ''}`}>
                        {dueDateDisplay ? new Date(dueDateDisplay).toLocaleDateString() : 'No due date'}
                        {isOverdue && <span className="overdue-badge">OVERDUE!</span>}
                        {isDueToday && <span className="today-badge">DUE TODAY</span>}
                        {isDueSoon && <span className="soon-badge">DUE SOON</span>}
                      </span>
                    </div>

                    {estimatedHours && (
                      <div className="meta-row">
                        <span className="meta-label">⏱️ Estimated:</span>
                        <span className="meta-value">{estimatedHours}h</span>
                      </div>
                    )}
                  </div>

                  {item.description && (
                    <div className="item-description-advanced">
                      {typeof item.description === 'object' ? 
                        item.description.display_value : item.description}
                    </div>
                  )}

                  <div className="progress-section-advanced">
                    <div className="progress-header-advanced">
                      <span className="progress-label-advanced">Progress: {progress}%</span>
                      <div className="progress-controls-advanced">
                        <button 
                          className="progress-btn decrement"
                          onClick={() => updateProgress(item, Math.max(0, progress - 25))}
                          disabled={progress <= 0}
                          title="Decrease progress by 25%"
                        >
                          −25%
                        </button>
                        <button 
                          className="progress-btn increment"
                          onClick={() => updateProgress(item, Math.min(100, progress + 25))}
                          disabled={progress >= 100}
                          title="Increase progress by 25%"
                        >
                          +25%
                        </button>
                        <button 
                          className="progress-btn complete"
                          onClick={() => updateProgress(item, 100)}
                          disabled={progress >= 100}
                          title="Mark as complete"
                        >
                          ✓ Complete
                        </button>
                      </div>
                    </div>
                    
                    <div className="progress-track-advanced">
                      <div 
                        className={`progress-fill-advanced ${statusValue === 'completed' ? 'completed' : ''}`}
                        style={{ width: `${progress}%` }}
                      >
                        <div className="progress-shimmer"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-footer-advanced">
                  <div className="action-buttons-advanced">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(item)}
                      title="Edit action item"
                    >
                      <span className="btn-icon">✏️</span>
                      <span className="btn-text">Edit Details</span>
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(item)}
                      title="Delete action item"
                    >
                      <span className="btn-icon">🗑️</span>
                      <span className="btn-text">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <ActionItemForm 
          item={editingItem}
          meetings={meetings}
          userSysId={userSysId}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}