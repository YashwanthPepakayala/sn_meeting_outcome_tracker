import React, { useState, useEffect } from 'react';
import { ActionItemService } from '../services/ActionItemService.js';
import { MeetingService } from '../services/MeetingService.js';
import { DecisionService } from '../services/DecisionService.js';

export default function PersonalDashboard({ user, userSysId }) {
  const [personalStats, setPersonalStats] = useState({
    myActionItems: [],
    myMeetings: [],
    myDecisions: [],
    overdueItems: 0,
    completedThisWeek: 0,
    upcomingMeetings: 0
  });
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  const actionService = new ActionItemService();
  const meetingService = new MeetingService();
  const decisionService = new DecisionService();

  useEffect(() => {
    if (userSysId) {
      loadPersonalData();
    }
  }, [userSysId]);

  const loadPersonalData = async () => {
    try {
      setLoading(true);

      // Load user-specific data
      const [myActions, allMeetings, allDecisions] = await Promise.all([
        actionService.list({ sysparm_query: `assigned_to=${userSysId}` }),
        meetingService.list({ sysparm_query: `organizer=${userSysId}` }),
        decisionService.list({ sysparm_query: `decision_maker=${userSysId}` })
      ]);

      // Calculate statistics
      const today = new Date();
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      const todayStr = today.toISOString().split('T')[0];

      const overdueCount = myActions.filter(action => {
        const dueDate = typeof action.due_date === 'object' ? action.due_date.value : action.due_date;
        const status = typeof action.status === 'object' ? action.status.value : action.status;
        return dueDate && dueDate < todayStr && status !== 'completed';
      }).length;

      const completedThisWeek = myActions.filter(action => {
        const status = typeof action.status === 'object' ? action.status.value : action.status;
        const updatedOn = typeof action.sys_updated_on === 'object' ? 
          new Date(action.sys_updated_on.value) : new Date(action.sys_updated_on);
        return status === 'completed' && updatedOn >= weekAgo;
      }).length;

      const upcomingMeetings = allMeetings.filter(meeting => {
        const meetingDate = typeof meeting.meeting_date === 'object' ? 
          meeting.meeting_date.value : meeting.meeting_date;
        return meetingDate && meetingDate.split(' ')[0] >= todayStr;
      }).length;

      setPersonalStats({
        myActionItems: myActions,
        myMeetings: allMeetings,
        myDecisions: allDecisions,
        overdueItems: overdueCount,
        completedThisWeek,
        upcomingMeetings
      });
    } catch (error) {
      console.error('Error loading personal data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateActionStatus = async (actionId, newStatus, newProgress = null) => {
    try {
      const updateData = { status: newStatus };
      if (newProgress !== null) {
        updateData.progress_percentage = newProgress;
      }
      
      await actionService.update(actionId, updateData);
      await loadPersonalData(); // Refresh data
      
      // Show success message
      showNotification('Action item updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating action:', error);
      showNotification('Failed to update action item', 'error');
    }
  };

  const showNotification = (message, type) => {
    // Create and show a notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const getFilteredActions = () => {
    let filtered = personalStats.myActionItems;
    
    switch (activeFilter) {
      case 'pending':
        filtered = filtered.filter(action => {
          const status = typeof action.status === 'object' ? action.status.value : action.status;
          return !['completed', 'cancelled'].includes(status);
        });
        break;
      case 'overdue':
        const todayStr = new Date().toISOString().split('T')[0];
        filtered = filtered.filter(action => {
          const dueDate = typeof action.due_date === 'object' ? action.due_date.value : action.due_date;
          const status = typeof action.status === 'object' ? action.status.value : action.status;
          return dueDate && dueDate < todayStr && status !== 'completed';
        });
        break;
      case 'completed':
        filtered = filtered.filter(action => {
          const status = typeof action.status === 'object' ? action.status.value : action.status;
          return status === 'completed';
        });
        break;
      default:
        break;
    }
    
    return filtered;
  };

  const getPriorityColor = (priority) => {
    const priorityValue = typeof priority === 'object' ? priority.value : priority;
    switch (priorityValue) {
      case 'urgent': return '#ef4444';
      case 'high': return '#f59e0b';
      case 'medium': return '#3b82f6';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const userName = typeof user?.name === 'object' ? user.name.display_value : user?.name || 'User';
  const firstName = typeof user?.first_name === 'object' ? user.first_name.display_value : user?.first_name || 'User';

  if (loading) {
    return (
      <div className="personal-loading">
        <div className="loading-spinner"></div>
        <p>Loading your personal dashboard...</p>
      </div>
    );
  }

  return (
    <div className="personal-dashboard fade-in">
      <div className="dashboard-header">
        <h1>Welcome back, {firstName}! 👋</h1>
        <p>Your personalized meeting and task overview</p>
      </div>

      {/* Personal Stats */}
      <div className="personal-stats-grid">
        <div className="personal-stat-card primary">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>{personalStats.myActionItems.length}</h3>
            <p>My Action Items</p>
          </div>
          <div className="stat-trend">📈</div>
        </div>

        <div className="personal-stat-card success">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>{personalStats.completedThisWeek}</h3>
            <p>Completed This Week</p>
          </div>
          <div className="stat-trend">🚀</div>
        </div>

        <div className={`personal-stat-card ${personalStats.overdueItems > 0 ? 'error' : 'warning'}`}>
          <div className="stat-icon">{personalStats.overdueItems > 0 ? '🚨' : '⏰'}</div>
          <div className="stat-content">
            <h3>{personalStats.overdueItems}</h3>
            <p>Overdue Items</p>
          </div>
          <div className="stat-trend">{personalStats.overdueItems > 0 ? '📉' : '✅'}</div>
        </div>

        <div className="personal-stat-card info">
          <div className="stat-icon">🏢</div>
          <div className="stat-content">
            <h3>{personalStats.upcomingMeetings}</h3>
            <p>Upcoming Meetings</p>
          </div>
          <div className="stat-trend">📅</div>
        </div>
      </div>

      {/* Action Items Section */}
      <div className="personal-content">
        <div className="card action-items-section">
          <div className="card-header">
            <h2 className="card-title">My Action Items</h2>
            <div className="filter-tabs">
              {['all', 'pending', 'overdue', 'completed'].map(filter => (
                <button
                  key={filter}
                  className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="card-body">
            {getFilteredActions().length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No {activeFilter} action items</h3>
                <p>You're all caught up! Great work! 🎉</p>
              </div>
            ) : (
              <div className="action-items-list">
                {getFilteredActions().map(action => {
                  const title = typeof action.title === 'object' ? action.title.display_value : action.title;
                  const dueDate = typeof action.due_date === 'object' ? action.due_date.display_value : action.due_date;
                  const status = typeof action.status === 'object' ? action.status.display_value : action.status;
                  const statusValue = typeof action.status === 'object' ? action.status.value : action.status;
                  const priority = typeof action.priority === 'object' ? action.priority.display_value : action.priority;
                  const progress = action.progress_percentage || 0;
                  const actionId = typeof action.sys_id === 'object' ? action.sys_id.value : action.sys_id;

                  const isOverdue = dueDate && dueDate < new Date().toISOString().split('T')[0] && statusValue !== 'completed';

                  return (
                    <div key={actionId} className={`action-item-card ${isOverdue ? 'overdue' : ''}`}>
                      <div className="action-item-header">
                        <div className="action-item-title">
                          <h4>{title}</h4>
                          <div className="action-item-meta">
                            <span 
                              className="priority-badge" 
                              style={{ backgroundColor: getPriorityColor(action.priority) }}
                            >
                              {priority}
                            </span>
                            <span className="due-date">
                              Due: {new Date(dueDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="action-item-actions">
                          {statusValue !== 'completed' && (
                            <>
                              <button
                                className="btn btn-sm btn-success"
                                onClick={() => updateActionStatus(actionId, 'completed', 100)}
                              >
                                ✅ Complete
                              </button>
                              <select
                                className="status-select"
                                value={statusValue}
                                onChange={(e) => updateActionStatus(actionId, e.target.value)}
                              >
                                <option value="not_started">Not Started</option>
                                <option value="in_progress">In Progress</option>
                                <option value="blocked">Blocked</option>
                                <option value="completed">Completed</option>
                              </select>
                            </>
                          )}
                        </div>
                      </div>
                      
                      <div className="progress-section">
                        <div className="progress-info">
                          <span>Progress: {progress}%</span>
                          <span className={`status-badge status-${statusValue?.replace('_', '-')}`}>
                            {status}
                          </span>
                        </div>
                        <div className="progress-bar-container">
                          <div className="progress-bar-track">
                            <div 
                              className="progress-bar-fill" 
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      {action.description && (
                        <p className="action-description">
                          {typeof action.description === 'object' ? 
                            action.description.display_value : action.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card recent-activity-section">
          <div className="card-header">
            <h2 className="card-title">Recent Activity</h2>
          </div>
          <div className="card-body">
            <div className="activity-timeline">
              {personalStats.myMeetings.slice(0, 3).map((meeting, index) => {
                const title = typeof meeting.title === 'object' ? meeting.title.display_value : meeting.title;
                const meetingDate = typeof meeting.meeting_date === 'object' ? 
                  meeting.meeting_date.display_value : meeting.meeting_date;
                
                return (
                  <div key={index} className="timeline-item">
                    <div className="timeline-icon">🏢</div>
                    <div className="timeline-content">
                      <h4>{title}</h4>
                      <p>Meeting scheduled for {new Date(meetingDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                );
              })}
              
              {personalStats.myDecisions.slice(0, 2).map((decision, index) => {
                const title = typeof decision.decision_title === 'object' ? 
                  decision.decision_title.display_value : decision.decision_title;
                const decisionDate = typeof decision.decision_date === 'object' ? 
                  decision.decision_date.display_value : decision.decision_date;
                
                return (
                  <div key={`decision-${index}`} className="timeline-item">
                    <div className="timeline-icon">⚖️</div>
                    <div className="timeline-content">
                      <h4>{title}</h4>
                      <p>Decision made on {new Date(decisionDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add specific styles for personal dashboard
const styles = `
.personal-dashboard {
  max-width: 1400px;
  margin: 0 auto;
}

.personal-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-xl);
  margin-bottom: var(--space-3xl);
}

.personal-stat-card {
  position: relative;
  padding: var(--space-xl);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(30px);
  border: 2px solid rgba(255, 255, 255, 0.1);
  transition: all var(--speed-normal);
  cursor: pointer;
  overflow: hidden;
}

.personal-stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--glass-bg);
  z-index: -1;
}

.personal-stat-card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.personal-stat-card .stat-icon {
  font-size: 2.5rem;
  animation: icon-bounce 2s ease-in-out infinite;
}

@keyframes icon-bounce {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
}

.personal-stat-card .stat-trend {
  font-size: 1.5rem;
  opacity: 0.7;
}

.personal-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-xl);
  align-items: start;
}

.filter-tabs {
  display: flex;
  gap: var(--space-sm);
  flex-wrap: wrap;
}

.filter-tab {
  padding: var(--space-sm) var(--space-lg);
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
  border: 2px solid transparent;
  border-radius: 20px;
  cursor: pointer;
  transition: all var(--speed-fast);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 0.85rem;
}

.filter-tab:hover {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.filter-tab.active {
  background: var(--quantum-blue);
  color: white;
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.action-items-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.action-item-card {
  padding: var(--space-lg);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  transition: all var(--speed-normal);
}

.action-item-card:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(0, 212, 255, 0.3);
  transform: translateY(-2px);
}

.action-item-card.overdue {
  border-color: rgba(239, 68, 68, 0.5);
  background: rgba(239, 68, 68, 0.1);
}

.action-item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-md);
}

.action-item-title h4 {
  font-family: var(--font-display);
  color: white;
  margin: 0 0 var(--space-sm) 0;
  font-size: 1.1rem;
}

.action-item-meta {
  display: flex;
  gap: var(--space-md);
  align-items: center;
  flex-wrap: wrap;
}

.priority-badge {
  padding: var(--space-xs) var(--space-md);
  border-radius: 15px;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.due-date {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  font-weight: 500;
}

.action-item-actions {
  display: flex;
  gap: var(--space-sm);
  align-items: center;
}

.status-select {
  padding: var(--space-xs) var(--space-sm);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  font-size: 0.85rem;
}

.progress-section {
  margin-bottom: var(--space-md);
}

.progress-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-sm);
}

.progress-info span:first-child {
  font-weight: 600;
  color: white;
}

.status-badge {
  padding: var(--space-xs) var(--space-sm);
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-not-started { background: rgba(107, 114, 128, 0.3); color: #9ca3af; }
.status-in-progress { background: rgba(245, 158, 11, 0.3); color: #f59e0b; }
.status-completed { background: rgba(16, 185, 129, 0.3); color: #10b981; }
.status-blocked { background: rgba(239, 68, 68, 0.3); color: #ef4444; }

.progress-bar-container {
  width: 100%;
}

.progress-bar-track {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--quantum-green), var(--quantum-blue));
  border-radius: 10px;
  transition: width var(--speed-normal);
  position: relative;
}

.action-description {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
}

.activity-timeline {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-md);
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  border-left: 3px solid var(--quantum-blue);
}

.timeline-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.timeline-content h4 {
  color: white;
  margin: 0 0 var(--space-xs) 0;
  font-size: 1rem;
}

.timeline-content p {
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  font-size: 0.9rem;
}

.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: var(--space-md) var(--space-lg);
  border-radius: 10px;
  color: white;
  font-weight: 600;
  z-index: 10000;
  animation: slideIn 0.3s ease-out;
}

.notification-success {
  background: linear-gradient(135deg, var(--quantum-green), #059669);
}

.notification-error {
  background: linear-gradient(135deg, var(--quantum-red), #dc2626);
}

@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@media (max-width: 1024px) {
  .personal-content {
    grid-template-columns: 1fr;
  }
  
  .personal-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .personal-stats-grid {
    grid-template-columns: 1fr;
  }
  
  .action-item-header {
    flex-direction: column;
    gap: var(--space-md);
  }
  
  .action-item-actions {
    align-self: stretch;
  }
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const existingStyle = document.querySelector('#personal-dashboard-styles');
  if (!existingStyle) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'personal-dashboard-styles';
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }
}