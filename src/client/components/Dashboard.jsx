import React, { useState, useEffect } from 'react';
import { MeetingService } from '../services/MeetingService.js';
import { ActionItemService } from '../services/ActionItemService.js';
import { DecisionService } from '../services/DecisionService.js';
import './Dashboard.css';

export default function Dashboard({ user, userSysId }) {
  const [stats, setStats] = useState({
    totalMeetings: 0,
    upcomingMeetings: 0,
    pendingActions: 0,
    overdueActions: 0,
    recentDecisions: 0,
    completedActions: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const meetingService = new MeetingService();
  const actionService = new ActionItemService();
  const decisionService = new DecisionService();

  useEffect(() => {
    loadDashboardData();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load all data in parallel
      const [meetings, actions, decisions] = await Promise.all([
        meetingService.list().catch(err => {
          console.error('Failed to load meetings:', err);
          return [];
        }),
        actionService.list().catch(err => {
          console.error('Failed to load actions:', err);
          return [];
        }),
        decisionService.list().catch(err => {
          console.error('Failed to load decisions:', err);
          return [];
        })
      ]);

      const today = new Date().toISOString().split('T')[0];
      
      // Calculate upcoming meetings
      const upcomingMeetings = meetings.filter(m => {
        const meetingDate = typeof m.meeting_date === 'object' ? 
          m.meeting_date.value : m.meeting_date;
        if (!meetingDate) return false;
        const meetingDateOnly = meetingDate.split(' ')[0];
        return meetingDateOnly >= today;
      });

      // Calculate pending actions
      const pendingActions = actions.filter(a => {
        const status = typeof a.status === 'object' ? a.status.value : a.status;
        return status && !['completed', 'cancelled'].includes(status);
      });

      // Calculate overdue actions
      const overdueActions = actions.filter(a => {
        const dueDate = typeof a.due_date === 'object' ? a.due_date.value : a.due_date;
        const status = typeof a.status === 'object' ? a.status.value : a.status;
        return dueDate && dueDate < today && status !== 'completed';
      });

      // Calculate completed actions
      const completedActions = actions.filter(a => {
        const status = typeof a.status === 'object' ? a.status.value : a.status;
        return status === 'completed';
      });

      // Calculate recent decisions (last 7 days)
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const recentDecisions = decisions.filter(d => {
        const decisionDate = typeof d.decision_date === 'object' ? 
          d.decision_date.value : d.decision_date;
        if (!decisionDate) return false;
        return new Date(decisionDate) >= weekAgo;
      });

      setStats({
        totalMeetings: meetings.length,
        upcomingMeetings: upcomingMeetings.length,
        pendingActions: pendingActions.length,
        overdueActions: overdueActions.length,
        recentDecisions: recentDecisions.length,
        completedActions: completedActions.length
      });

      // Create recent activity timeline
      const activity = [];
      
      // Add recent meetings
      meetings.slice(0, 3).forEach(m => {
        const title = typeof m.title === 'object' ? m.title.display_value : m.title;
        const meetingDate = typeof m.meeting_date === 'object' ? 
          m.meeting_date.display_value : m.meeting_date;
        const createdOn = typeof m.sys_created_on === 'object' ? 
          m.sys_created_on.value : m.sys_created_on;
          
        if (title && meetingDate) {
          activity.push({
            type: 'meeting',
            title: title,
            date: createdOn || meetingDate,
            displayDate: meetingDate,
            icon: '🏢',
            description: `Meeting scheduled for ${new Date(meetingDate).toLocaleDateString()}`
          });
        }
      });

      // Add recent actions
      actions.slice(0, 4).forEach(a => {
        const title = typeof a.title === 'object' ? a.title.display_value : a.title;
        const createdOn = typeof a.sys_created_on === 'object' ? 
          a.sys_created_on.value : a.sys_created_on;
        const assignedTo = typeof a.assigned_to === 'object' ? 
          a.assigned_to.display_value : a.assigned_to;
          
        if (title && createdOn) {
          activity.push({
            type: 'action',
            title: title,
            date: createdOn,
            icon: '✅',
            description: `Assigned to ${assignedTo || 'Unknown'}`
          });
        }
      });

      // Add recent decisions
      decisions.slice(0, 3).forEach(d => {
        const title = typeof d.decision_title === 'object' ? 
          d.decision_title.display_value : d.decision_title;
        const decisionDate = typeof d.decision_date === 'object' ? 
          d.decision_date.value : d.decision_date;
        const impact = typeof d.impact === 'object' ? 
          d.impact.display_value : d.impact;
          
        if (title && decisionDate) {
          activity.push({
            type: 'decision',
            title: title,
            date: decisionDate,
            icon: '⚖️',
            description: `${impact || 'Medium'} impact decision`
          });
        }
      });

      // Sort by date and take most recent 8
      const sortedActivity = activity
        .filter(item => item.date)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 8);

      setRecentActivity(sortedActivity);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    // Create a visual feedback effect
    const button = event.target.closest('.quick-action-btn');
    if (button) {
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = '';
      }, 150);
    }
    
    // Show coming soon notification for now
    showNotification(`${action} feature coming soon! 🚀`, 'info');
  };

  const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-icon">${type === 'info' ? 'ℹ️' : '✅'}</span>
        <span class="notification-message">${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
      notification.style.opacity = '1';
    });
    
    // Remove after 3 seconds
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
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">
          <h2>Loading Dashboard...</h2>
          <p>Gathering quantum data streams</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-icon">⚠️</div>
        <h2>Dashboard Error</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadDashboardData}>
          🔄 Retry Loading
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <h1>Mission Control Dashboard</h1>
        <p>Real-time insights into your meeting ecosystem and action execution</p>
        <button className="refresh-btn" onClick={loadDashboardData} title="Refresh Data">
          🔄
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary" onClick={() => handleQuickAction('View All Meetings')}>
          <div className="stat-icon">🏢</div>
          <div className="stat-content">
            <h3>{stats.totalMeetings}</h3>
            <p>Total Meetings</p>
          </div>
          <div className="stat-trend">
            {stats.totalMeetings > 0 ? '📈' : '📊'}
          </div>
        </div>

        <div className="stat-card success" onClick={() => handleQuickAction('View Upcoming')}>
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>{stats.upcomingMeetings}</h3>
            <p>Upcoming Meetings</p>
          </div>
          <div className="stat-trend">🚀</div>
        </div>

        <div className="stat-card warning" onClick={() => handleQuickAction('Manage Pending')}>
          <div className="stat-icon">⏰</div>
          <div className="stat-content">
            <h3>{stats.pendingActions}</h3>
            <p>Pending Actions</p>
          </div>
          <div className="stat-trend">
            {stats.pendingActions > 5 ? '📈' : '📊'}
          </div>
        </div>

        <div className={`stat-card ${stats.overdueActions > 0 ? 'error' : 'success'}`} 
             onClick={() => handleQuickAction('Review Overdue')}>
          <div className="stat-icon">
            {stats.overdueActions > 0 ? '🚨' : '✅'}
          </div>
          <div className="stat-content">
            <h3>{stats.overdueActions}</h3>
            <p>Overdue Actions</p>
          </div>
          <div className="stat-trend">
            {stats.overdueActions > 0 ? '⚠️' : '🎉'}
          </div>
        </div>

        <div className="stat-card info" onClick={() => handleQuickAction('View Recent Decisions')}>
          <div className="stat-icon">⚖️</div>
          <div className="stat-content">
            <h3>{stats.recentDecisions}</h3>
            <p>Recent Decisions</p>
          </div>
          <div className="stat-trend">🎯</div>
        </div>

        <div className="stat-card success" onClick={() => handleQuickAction('View Completed')}>
          <div className="stat-icon">🎖️</div>
          <div className="stat-content">
            <h3>{stats.completedActions}</h3>
            <p>Completed Actions</p>
          </div>
          <div className="stat-trend">💪</div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="card activity-card">
          <div className="card-header">
            <h2 className="card-title">🕐 Recent Activity</h2>
            <p className="card-subtitle">Latest updates across your meeting ecosystem</p>
          </div>
          <div className="card-body">
            {recentActivity.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No Recent Activity</h3>
                <p>Start by creating your first meeting to see activity here!</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleQuickAction('Create First Meeting')}
                >
                  🚀 Get Started
                </button>
              </div>
            ) : (
              <div className="activity-list">
                {recentActivity.map((activity, index) => (
                  <div key={index} className={`activity-item activity-${activity.type}`}>
                    <div className="activity-icon">{activity.icon}</div>
                    <div className="activity-content">
                      <h4>{activity.title}</h4>
                      <p className="activity-description">{activity.description}</p>
                      <span className="activity-type">{activity.type}</span>
                    </div>
                    <div className="activity-date">
                      <span className="date-text">
                        {new Date(activity.date).toLocaleDateString()}
                      </span>
                      <span className="time-text">
                        {new Date(activity.date).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card quick-actions-card">
          <div className="card-header">
            <h2 className="card-title">⚡ Quick Actions</h2>
            <p className="card-subtitle">Jump into your most common workflows</p>
          </div>
          <div className="card-body">
            <div className="quick-actions">
              <button 
                className="quick-action-btn primary-action"
                onClick={() => handleQuickAction('New Meeting')}
              >
                <span className="action-icon">➕</span>
                <span className="action-text">New Meeting</span>
              </button>
              <button 
                className="quick-action-btn success-action"
                onClick={() => handleQuickAction('Add Action Item')}
              >
                <span className="action-icon">✅</span>
                <span className="action-text">Add Action</span>
              </button>
              <button 
                className="quick-action-btn warning-action"
                onClick={() => handleQuickAction('Record Decision')}
              >
                <span className="action-icon">⚖️</span>
                <span className="action-text">Record Decision</span>
              </button>
              <button 
                className="quick-action-btn info-action"
                onClick={() => handleQuickAction('View Analytics')}
              >
                <span className="action-icon">📊</span>
                <span className="action-text">Analytics</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Indicator */}
      <div className="performance-indicator">
        <div className="performance-text">
          System Status: <span className="status-online">Online</span>
        </div>
        <div className="performance-dots">
          <div className="dot active"></div>
          <div className="dot active"></div>
          <div className="dot active"></div>
        </div>
      </div>
    </div>
  );
}

// Add notification styles
const notificationStyles = `
.notification {
  position: fixed;
  top: 80px;
  right: 20px;
  padding: var(--space-lg) var(--space-xl);
  border-radius: 15px;
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  z-index: 10000;
  transform: translateX(100%);
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  max-width: 350px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.notification-info {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 197, 253, 0.1));
  border-color: rgba(59, 130, 246, 0.4);
}

.notification-content {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.notification-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.notification-message {
  color: white;
  font-weight: 600;
  font-size: 0.95rem;
}

.dashboard-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  text-align: center;
  color: white;
}

.dashboard-error .error-icon {
  font-size: 4rem;
  margin-bottom: var(--space-lg);
}

.dashboard-error h2 {
  font-family: var(--font-display);
  margin-bottom: var(--space-md);
  color: var(--quantum-red);
}

.refresh-btn {
  position: absolute;
  top: var(--space-lg);
  right: var(--space-lg);
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--speed-normal);
  font-size: 1.2rem;
}

.refresh-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(180deg) scale(1.1);
  border-color: var(--quantum-blue);
}

.performance-indicator {
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  border-radius: 25px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
}

.status-online {
  color: var(--quantum-green);
  font-weight: 700;
}

.performance-dots {
  display: flex;
  gap: var(--space-xs);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transition: all var(--speed-fast);
}

.dot.active {
  background: var(--quantum-green);
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
  animation: dot-pulse 2s ease-in-out infinite;
}

@keyframes dot-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.8; }
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const existingStyle = document.querySelector('#dashboard-notification-styles');
  if (!existingStyle) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'dashboard-notification-styles';
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
  }
}