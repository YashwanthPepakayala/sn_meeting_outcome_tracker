import React, { useState, useEffect } from 'react';
import { MeetingService } from '../services/MeetingService.js';
import { ActionItemService } from '../services/ActionItemService.js';
import { DecisionService } from '../services/DecisionService.js';

export default function Analytics({ user, userSysId }) {
  const [analytics, setAnalytics] = useState({
    meetings: {},
    actions: {},
    decisions: {},
    trends: {},
    performance: {}
  });
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('30days');
  const [activeChart, setActiveChart] = useState('overview');
  const [error, setError] = useState(null);

  const meetingService = new MeetingService();
  const actionService = new ActionItemService();
  const decisionService = new DecisionService();

  useEffect(() => {
    loadAnalytics();
  }, [timeframe]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      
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

      // Calculate date boundaries
      const now = new Date();
      const daysBack = timeframe === '7days' ? 7 : timeframe === '30days' ? 30 : timeframe === '90days' ? 90 : 365;
      const cutoffDate = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000));

      // Advanced analytics calculations
      const analyticsData = calculateAdvancedAnalytics(meetings, actions, decisions, cutoffDate, userSysId);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Error loading analytics:', error);
      setError('Failed to load analytics data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const calculateAdvancedAnalytics = (meetings, actions, decisions, cutoffDate, userSysId) => {
    // Filter data by timeframe
    const filteredMeetings = meetings.filter(m => {
      const createdDate = typeof m.sys_created_on === 'object' ? 
        m.sys_created_on.value : m.sys_created_on;
      return new Date(createdDate) >= cutoffDate;
    });

    const filteredActions = actions.filter(a => {
      const createdDate = typeof a.sys_created_on === 'object' ? 
        a.sys_created_on.value : a.sys_created_on;
      return new Date(createdDate) >= cutoffDate;
    });

    const filteredDecisions = decisions.filter(d => {
      const createdDate = typeof d.sys_created_on === 'object' ? 
        d.sys_created_on.value : d.sys_created_on;
      return new Date(createdDate) >= cutoffDate;
    });

    // Meeting Analytics
    const meetingsByType = {};
    const meetingsByStatus = {};
    const meetingsPerWeek = {};
    
    filteredMeetings.forEach(m => {
      const type = typeof m.meeting_type === 'object' ? 
        m.meeting_type.display_value : m.meeting_type || 'Other';
      const status = typeof m.status === 'object' ? 
        m.status.display_value : m.status || 'Planned';
      const createdDate = new Date(typeof m.sys_created_on === 'object' ? 
        m.sys_created_on.value : m.sys_created_on);
      const week = getWeekKey(createdDate);
      
      meetingsByType[type] = (meetingsByType[type] || 0) + 1;
      meetingsByStatus[status] = (meetingsByStatus[status] || 0) + 1;
      meetingsPerWeek[week] = (meetingsPerWeek[week] || 0) + 1;
    });

    // Action Item Analytics
    const actionsByPriority = {};
    const actionsByStatus = {};
    const actionsByCategory = {};
    const actionsPerWeek = {};
    const completionTrend = {};
    
    let totalProgress = 0;
    let completedActions = 0;
    let overdueActions = 0;
    let myActions = 0;

    const today = new Date().toISOString().split('T')[0];

    filteredActions.forEach(a => {
      const priority = typeof a.priority === 'object' ? 
        a.priority.display_value : a.priority || 'Medium';
      const status = typeof a.status === 'object' ? 
        a.status.display_value : a.status || 'Not Started';
      const statusValue = typeof a.status === 'object' ? 
        a.status.value : a.status;
      const category = typeof a.category === 'object' ? 
        a.category.display_value : a.category || 'General';
      const assignedTo = typeof a.assigned_to === 'object' ? 
        a.assigned_to.value : a.assigned_to;
      const dueDate = typeof a.due_date === 'object' ? 
        a.due_date.value : a.due_date;
      const progress = a.progress_percentage || 0;
      const createdDate = new Date(typeof a.sys_created_on === 'object' ? 
        a.sys_created_on.value : a.sys_created_on);
      const week = getWeekKey(createdDate);
      
      actionsByPriority[priority] = (actionsByPriority[priority] || 0) + 1;
      actionsByStatus[status] = (actionsByStatus[status] || 0) + 1;
      actionsByCategory[category] = (actionsByCategory[category] || 0) + 1;
      actionsPerWeek[week] = (actionsPerWeek[week] || 0) + 1;
      
      totalProgress += progress;
      
      if (statusValue === 'completed') {
        completedActions++;
        const completedWeek = getWeekKey(new Date(typeof a.sys_updated_on === 'object' ? 
          a.sys_updated_on.value : a.sys_updated_on));
        completionTrend[completedWeek] = (completionTrend[completedWeek] || 0) + 1;
      }
      
      if (dueDate && dueDate < today && statusValue !== 'completed') {
        overdueActions++;
      }
      
      if (assignedTo === userSysId) {
        myActions++;
      }
    });

    // Decision Analytics
    const decisionsByImpact = {};
    const decisionsByStatus = {};
    const decisionsPerWeek = {};
    
    filteredDecisions.forEach(d => {
      const impact = typeof d.impact === 'object' ? 
        d.impact.display_value : d.impact || 'Medium';
      const status = typeof d.status === 'object' ? 
        d.status.display_value : d.status || 'Proposed';
      const createdDate = new Date(typeof d.sys_created_on === 'object' ? 
        d.sys_created_on.value : d.sys_created_on);
      const week = getWeekKey(createdDate);
      
      decisionsByImpact[impact] = (decisionsByImpact[impact] || 0) + 1;
      decisionsByStatus[status] = (decisionsByStatus[status] || 0) + 1;
      decisionsPerWeek[week] = (decisionsPerWeek[week] || 0) + 1;
    });

    // Performance Metrics
    const avgProgress = filteredActions.length > 0 ? 
      (totalProgress / filteredActions.length).toFixed(1) : 0;
    const completionRate = filteredActions.length > 0 ? 
      ((completedActions / filteredActions.length) * 100).toFixed(1) : 0;
    const overdueRate = filteredActions.length > 0 ? 
      ((overdueActions / filteredActions.length) * 100).toFixed(1) : 0;

    return {
      meetings: {
        total: filteredMeetings.length,
        byType: meetingsByType,
        byStatus: meetingsByStatus,
        trend: meetingsPerWeek
      },
      actions: {
        total: filteredActions.length,
        byPriority: actionsByPriority,
        byStatus: actionsByStatus,
        byCategory: actionsByCategory,
        trend: actionsPerWeek,
        completed: completedActions,
        overdue: overdueActions,
        myItems: myActions,
        completionTrend
      },
      decisions: {
        total: filteredDecisions.length,
        byImpact: decisionsByImpact,
        byStatus: decisionsByStatus,
        trend: decisionsPerWeek
      },
      performance: {
        avgProgress: parseFloat(avgProgress),
        completionRate: parseFloat(completionRate),
        overdueRate: parseFloat(overdueRate),
        productivity: completedActions / Math.max(1, (timeframe === '7days' ? 1 : timeframe === '30days' ? 4 : timeframe === '90days' ? 12 : 52)) // items per week
      }
    };
  };

  const getWeekKey = (date) => {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const week = Math.ceil(((date - startOfYear) / 86400000 + 1) / 7);
    return `${date.getFullYear()}-W${week.toString().padStart(2, '0')}`;
  };

  const chartTypes = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'meetings', label: 'Meetings', icon: '🏢' },
    { id: 'actions', label: 'Actions', icon: '✅' },
    { id: 'decisions', label: 'Decisions', icon: '⚖️' },
    { id: 'trends', label: 'Trends', icon: '📈' },
    { id: 'performance', label: 'Performance', icon: '🎯' }
  ];

  const renderChart = (data, title, colors, type = 'pie') => {
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    if (total === 0) {
      return (
        <div className="chart-empty">
          <div className="empty-chart-icon">📊</div>
          <p>No data for this period</p>
        </div>
      );
    }

    if (type === 'bar') {
      const maxValue = Math.max(...Object.values(data));
      
      return (
        <div className="bar-chart">
          {Object.entries(data).map(([key, value], index) => {
            const percentage = maxValue > 0 ? (value / maxValue * 100) : 0;
            return (
              <div key={key} className="bar-item">
                <div className="bar-container">
                  <div 
                    className="bar-fill"
                    style={{ 
                      height: `${percentage}%`,
                      backgroundColor: colors[index % colors.length]
                    }}
                  >
                    <div className="bar-shimmer"></div>
                  </div>
                </div>
                <div className="bar-label">{key}</div>
                <div className="bar-value">{value}</div>
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <div className="pie-chart-advanced">
        {Object.entries(data).map(([key, value], index) => {
          const percentage = (value / total * 100).toFixed(1);
          return (
            <div key={key} className="chart-item-advanced">
              <div 
                className="chart-indicator-advanced" 
                style={{ backgroundColor: colors[index % colors.length] }}
              ></div>
              <div className="chart-content">
                <span className="chart-label-advanced">{key}</span>
                <div className="chart-metrics">
                  <span className="chart-value-advanced">{value}</span>
                  <span className="chart-percentage">({percentage}%)</span>
                </div>
              </div>
              <div 
                className="chart-progress-bar"
                style={{ width: `${percentage}%`, backgroundColor: colors[index % colors.length] }}
              ></div>
            </div>
          );
        })}
      </div>
    );
  };

  const colors = [
    '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', 
    '#ef4444', '#06b6d4', '#84cc16', '#f97316',
    '#ec4899', '#6366f1', '#14b8a6', '#f59e0b'
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">
          <h2>Analyzing Data...</h2>
          <p>Computing advanced analytics with AI insights</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Analytics Error</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadAnalytics}>
          🔄 Retry Analysis
        </button>
      </div>
    );
  }

  return (
    <div className="analytics-dashboard fade-in">
      <div className="analytics-header">
        <div className="header-main">
          <h1>📈 Advanced Analytics Intelligence Center</h1>
          <p>Deep insights into your meeting effectiveness, action execution, and decision-making with quantum-level precision</p>
        </div>
        <div className="timeframe-controls">
          <label className="timeframe-label">📅 Time Period:</label>
          <select
            className="timeframe-select"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
            <option value="365days">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="kpi-grid">
        <div className="kpi-card productivity">
          <div className="kpi-icon">🚀</div>
          <div className="kpi-content">
            <h3>{analytics.performance.productivity?.toFixed(1) || 0}</h3>
            <p>Items/Week</p>
            <span className="kpi-label">Productivity Rate</span>
          </div>
        </div>

        <div className="kpi-card completion">
          <div className="kpi-icon">🎯</div>
          <div className="kpi-content">
            <h3>{analytics.performance.completionRate || 0}%</h3>
            <p>Completion</p>
            <span className="kpi-label">Success Rate</span>
          </div>
        </div>

        <div className="kpi-card progress">
          <div className="kpi-icon">📊</div>
          <div className="kpi-content">
            <h3>{analytics.performance.avgProgress || 0}%</h3>
            <p>Avg Progress</p>
            <span className="kpi-label">Overall Progress</span>
          </div>
        </div>

        <div className={`kpi-card ${analytics.performance.overdueRate > 20 ? 'warning' : 'success'}`}>
          <div className="kpi-icon">{analytics.performance.overdueRate > 20 ? '⚠️' : '✅'}</div>
          <div className="kpi-content">
            <h3>{analytics.performance.overdueRate || 0}%</h3>
            <p>Overdue Rate</p>
            <span className="kpi-label">Time Management</span>
          </div>
        </div>
      </div>

      {/* Chart Navigation */}
      <div className="chart-navigation">
        {chartTypes.map(chart => (
          <button
            key={chart.id}
            className={`chart-nav-btn ${activeChart === chart.id ? 'active' : ''}`}
            onClick={() => setActiveChart(chart.id)}
          >
            <span className="nav-icon">{chart.icon}</span>
            <span className="nav-label">{chart.label}</span>
          </button>
        ))}
      </div>

      {/* Dynamic Chart Content */}
      <div className="charts-container">
        {activeChart === 'overview' && (
          <div className="overview-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h3>📊 Summary Statistics</h3>
                <p>Key metrics at a glance</p>
              </div>
              <div className="chart-body">
                <div className="summary-stats">
                  <div className="summary-item">
                    <span className="summary-icon">🏢</span>
                    <span className="summary-label">Meetings</span>
                    <span className="summary-value">{analytics.meetings.total}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-icon">✅</span>
                    <span className="summary-label">Action Items</span>
                    <span className="summary-value">{analytics.actions.total}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-icon">⚖️</span>
                    <span className="summary-label">Decisions</span>
                    <span className="summary-value">{analytics.decisions.total}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-icon">🎯</span>
                    <span className="summary-label">Completed</span>
                    <span className="summary-value">{analytics.actions.completed}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h3>🎯 Performance Insights</h3>
                <p>Your team's effectiveness metrics</p>
              </div>
              <div className="chart-body">
                <div className="insights-grid">
                  <div className="insight-card">
                    <div className="insight-metric">{analytics.performance.completionRate}%</div>
                    <div className="insight-label">Completion Rate</div>
                    <div className={`insight-trend ${analytics.performance.completionRate >= 80 ? 'up' : analytics.performance.completionRate >= 60 ? 'stable' : 'down'}`}>
                      {analytics.performance.completionRate >= 80 ? '📈 Excellent' : 
                       analytics.performance.completionRate >= 60 ? '📊 Good' : '📉 Needs Attention'}
                    </div>
                  </div>
                  
                  <div className="insight-card">
                    <div className="insight-metric">{analytics.performance.productivity?.toFixed(1) || 0}</div>
                    <div className="insight-label">Items per Week</div>
                    <div className="insight-trend up">📈 Productive</div>
                  </div>
                  
                  <div className="insight-card">
                    <div className="insight-metric">{analytics.actions.overdue}</div>
                    <div className="insight-label">Overdue Items</div>
                    <div className={`insight-trend ${analytics.actions.overdue === 0 ? 'up' : analytics.actions.overdue <= 3 ? 'stable' : 'down'}`}>
                      {analytics.actions.overdue === 0 ? '✅ Perfect' : 
                       analytics.actions.overdue <= 3 ? '⚠️ Monitor' : '🚨 Critical'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeChart === 'meetings' && (
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h3>🏢 Meetings by Type</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.meetings.byType, 'Meeting Types', colors)}
              </div>
            </div>
            
            <div className="chart-card">
              <div className="chart-header">
                <h3>📋 Meeting Status</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.meetings.byStatus, 'Meeting Status', colors.slice(2))}
              </div>
            </div>
          </div>
        )}

        {activeChart === 'actions' && (
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h3>🔥 Actions by Priority</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.actions.byPriority, 'Priority Distribution', ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'])}
              </div>
            </div>
            
            <div className="chart-card">
              <div className="chart-header">
                <h3>📊 Action Status</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.actions.byStatus, 'Status Distribution', colors.slice(1))}
              </div>
            </div>
            
            <div className="chart-card">
              <div className="chart-header">
                <h3>📂 Categories</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.actions.byCategory, 'Category Distribution', colors.slice(4), 'bar')}
              </div>
            </div>
          </div>
        )}

        {activeChart === 'decisions' && (
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h3>⚖️ Decisions by Impact</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.decisions.byImpact, 'Impact Levels', ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'])}
              </div>
            </div>
            
            <div className="chart-card">
              <div className="chart-header">
                <h3>📈 Decision Status</h3>
              </div>
              <div className="chart-body">
                {renderChart(analytics.decisions.byStatus, 'Decision Progress', colors.slice(3))}
              </div>
            </div>
          </div>
        )}

        {activeChart === 'performance' && (
          <div className="performance-dashboard">
            <div className="performance-metrics">
              <div className="metric-card-large completion-metric">
                <div className="metric-visual">
                  <div className="circular-progress">
                    <svg className="progress-ring" width="120" height="120">
                      <circle
                        className="progress-ring-bg"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                      />
                      <circle
                        className="progress-ring-fill"
                        stroke="#10b981"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                        strokeDasharray={`${analytics.performance.completionRate * 3.27} 327`}
                        strokeDashoffset="0"
                        transform="rotate(-90 60 60)"
                      />
                    </svg>
                    <div className="progress-text">
                      <span className="progress-number">{analytics.performance.completionRate}%</span>
                      <span className="progress-subtitle">Complete</span>
                    </div>
                  </div>
                </div>
                <div className="metric-info">
                  <h3>Completion Rate</h3>
                  <p>Percentage of action items successfully completed</p>
                </div>
              </div>

              <div className="performance-insights">
                <h3>🎯 Key Insights</h3>
                <div className="insights-list">
                  <div className={`insight-item ${analytics.performance.completionRate >= 80 ? 'positive' : analytics.performance.completionRate >= 60 ? 'neutral' : 'negative'}`}>
                    <span className="insight-icon">
                      {analytics.performance.completionRate >= 80 ? '🌟' : 
                       analytics.performance.completionRate >= 60 ? '👍' : '📈'}
                    </span>
                    <span className="insight-text">
                      {analytics.performance.completionRate >= 80 ? 
                        'Outstanding completion rate! Your team is highly effective at executing tasks.' :
                        analytics.performance.completionRate >= 60 ?
                        'Good completion rate. Consider reviewing processes for pending items.' :
                        'Completion rate needs improvement. Focus on removing blockers and setting realistic deadlines.'
                      }
                    </span>
                  </div>

                  {analytics.actions.overdue > 0 && (
                    <div className="insight-item negative">
                      <span className="insight-icon">⚠️</span>
                      <span className="insight-text">
                        {analytics.actions.overdue} overdue items require immediate attention to maintain project timelines.
                      </span>
                    </div>
                  )}

                  <div className="insight-item positive">
                    <span className="insight-icon">🎉</span>
                    <span className="insight-text">
                      {analytics.actions.completed} action items completed this period - great progress!
                    </span>
                  </div>

                  <div className="insight-item neutral">
                    <span className="insight-icon">📊</span>
                    <span className="insight-text">
                      Average productivity: {analytics.performance.productivity?.toFixed(1) || 0} items completed per week.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Ultra-Advanced Styles - CSS-in-JS injection
const analyticsStyles = `
/* ULTIMATE CURSOR FIXES FOR ANALYTICS */
.analytics-dashboard,
.analytics-dashboard *,
.analytics-dashboard *::before,
.analytics-dashboard *::after {
  cursor: auto !important;
}

.analytics-dashboard button,
.analytics-dashboard .btn,
.analytics-dashboard .chart-nav-btn,
.analytics-dashboard .kpi-card,
.analytics-dashboard .insight-card,
.analytics-dashboard select,
.analytics-dashboard .timeframe-select {
  cursor: pointer !important;
}

.analytics-dashboard input,
.analytics-dashboard textarea {
  cursor: text !important;
}

.analytics-dashboard {
  max-width: 1800px;
  margin: 0 auto;
  cursor: auto !important;
}

.analytics-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-10);
  padding: var(--space-10);
  background: 
    linear-gradient(135deg, 
      rgba(59, 130, 246, 0.1) 0%,
      rgba(139, 92, 246, 0.08) 25%,
      rgba(16, 185, 129, 0.06) 50%,
      rgba(245, 158, 11, 0.04) 75%,
      rgba(239, 68, 68, 0.02) 100%
    ),
    var(--glass-strong);
  backdrop-filter: blur(40px);
  border: 2px solid var(--glass-border-medium);
  border-radius: 32px;
  box-shadow: var(--shadow-divine);
  position: relative;
  overflow: hidden;
}

.analytics-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.06) 0%, transparent 50%);
  animation: header-analytics-flow 15s ease-in-out infinite;
  pointer-events: none;
}

@keyframes header-analytics-flow {
  0%, 100% { opacity: 0.6; transform: translate(0, 0); }
  50% { opacity: 0.9; transform: translate(20px, -10px); }
}

.header-main h1 {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: var(--space-4);
  background: linear-gradient(135deg, 
    #ffffff 0%,
    #60a5fa 20%,
    #a855f7 40%,
    #10b981 60%,
    #f59e0b 80%,
    #ef4444 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  z-index: 2;
}

.header-main p {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  line-height: 1.5;
  max-width: 650px;
  position: relative;
  z-index: 2;
}

.timeframe-controls {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  background: rgba(255, 255, 255, 0.05);
  padding: var(--space-5) var(--space-8);
  border-radius: 20px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  position: relative;
  z-index: 2;
}

.timeframe-label {
  font-weight: 700;
  color: var(--primary-200);
  white-space: nowrap;
  font-size: 1rem;
}

.timeframe-select {
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: var(--space-3) var(--space-10) var(--space-3) var(--space-4);
  color: white;
  font-weight: 700;
  cursor: pointer !important;
  min-width: 160px;
  backdrop-filter: blur(15px);
  transition: all var(--duration-300);
}

.timeframe-select:focus {
  outline: none;
  border-color: var(--primary-400);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-8);
  margin-bottom: var(--space-12);
}

.kpi-card {
  background: var(--glass-ultra);
  backdrop-filter: blur(35px);
  border: 2px solid var(--glass-border-light);
  border-radius: 24px;
  padding: var(--space-8);
  display: flex;
  align-items: center;
  gap: var(--space-6);
  transition: all var(--duration-500) var(--ease-out-expo);
  position: relative;
  overflow: hidden;
  cursor: pointer !important;
  min-height: 140px;
}

.kpi-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--gradient-cosmic);
  opacity: 0.8;
}

.kpi-card.productivity::before { 
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); 
}
.kpi-card.completion::before { 
  background: linear-gradient(135deg, #4ecdc4 0%, #56ab2f 100%); 
}
.kpi-card.progress::before { 
  background: linear-gradient(135deg, #8360c3 0%, #2ebf91 100%); 
}
.kpi-card.warning::before { 
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); 
}
.kpi-card.success::before { 
  background: linear-gradient(135deg, #4ecdc4 0%, #56ab2f 100%); 
}

.kpi-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: var(--shadow-divine);
  border-color: var(--glass-border-strong);
}

.kpi-icon {
  font-size: 3.5rem;
  animation: kpi-cosmic-float 4s ease-in-out infinite;
  background: var(--gradient-cosmic);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes kpi-cosmic-float {
  0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
  25% { transform: translateY(-5px) rotate(2deg) scale(1.05); }
  75% { transform: translateY(3px) rotate(-2deg) scale(0.98); }
}

.kpi-content {
  flex: 1;
}

.kpi-content h3 {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 900;
  color: white;
  margin: 0;
  line-height: 1;
  text-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
  background: var(--gradient-cosmic);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.kpi-content p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin: var(--space-2) 0;
  font-weight: 700;
}

.kpi-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.chart-navigation {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  margin-bottom: var(--space-10);
  padding: var(--space-3);
  background: var(--glass-ultra);
  border-radius: 24px;
  backdrop-filter: blur(25px);
  border: 2px solid var(--glass-border-light);
  overflow-x: auto;
  scrollbar-width: none;
}

.chart-navigation::-webkit-scrollbar {
  display: none;
}

.chart-nav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-6);
  background: transparent;
  border: 2px solid transparent;
  border-radius: 18px;
  cursor: pointer !important;
  transition: all var(--duration-500) var(--ease-out-expo);
  color: rgba(255, 255, 255, 0.7);
  font-weight: 700;
  min-width: 100px;
  position: relative;
  overflow: hidden;
}

.chart-nav-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transition: left var(--duration-500);
}

.chart-nav-btn:hover::before,
.chart-nav-btn.active::before {
  left: 100%;
}

.chart-nav-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: white;
  transform: translateY(-4px) scale(1.05);
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.chart-nav-btn.active {
  background: var(--gradient-cosmic);
  color: white;
  transform: translateY(-4px) scale(1.05);
  box-shadow: 
    var(--shadow-lg), 
    0 0 30px rgba(59, 130, 246, 0.5);
}

.nav-icon {
  font-size: 1.8rem;
  animation: nav-icon-pulse 3s ease-in-out infinite;
}

@keyframes nav-icon-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.nav-label {
  font-size: 0.85rem;
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 800;
}

.charts-container {
  min-height: 600px;
  position: relative;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: var(--space-8);
}

.overview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
}

.chart-card {
  background: var(--glass-ultra);
  backdrop-filter: blur(35px);
  border: 2px solid var(--glass-border-light);
  border-radius: 24px;
  box-shadow: var(--shadow-ethereal);
  overflow: hidden;
  transition: all var(--duration-500) var(--ease-out-expo);
  position: relative;
}

.chart-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--gradient-cosmic);
  opacity: 0.6;
}

.chart-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: var(--shadow-divine);
  border-color: var(--glass-border-medium);
}

.chart-header {
  padding: var(--space-8);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.06) 0%, 
    rgba(255, 255, 255, 0.02) 100%
  );
}

.chart-header h3 {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 800;
  color: white;
  margin-bottom: var(--space-2);
  background: var(--gradient-cosmic);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.chart-header p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin: 0;
  font-weight: 500;
}

.chart-body {
  padding: var(--space-8);
}

.chart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 250px;
  color: rgba(255, 255, 255, 0.5);
}

.empty-chart-icon {
  font-size: 4rem;
  margin-bottom: var(--space-4);
  opacity: 0.5;
  animation: empty-chart-bounce 3s ease-in-out infinite;
}

@keyframes empty-chart-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.pie-chart-advanced {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.chart-item-advanced {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-4);
  background: rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  transition: all var(--duration-300);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.chart-item-advanced:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateX(var(--space-3));
  border-color: rgba(255, 255, 255, 0.1);
}

.chart-indicator-advanced {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  flex-shrink: 0;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
  position: relative;
}

.chart-indicator-advanced::after {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  border-radius: 8px;
  box-shadow: 0 0 10px currentColor;
  opacity: 0.3;
}

.chart-content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-label-advanced {
  font-weight: 700;
  color: white;
  font-size: 1rem;
}

.chart-metrics {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.chart-value-advanced {
  font-family: var(--font-mono);
  font-weight: 800;
  color: var(--primary-300);
  font-size: 1.1rem;
}

.chart-percentage {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
  font-weight: 600;
}

.chart-progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  transition: width var(--duration-700) var(--ease-out-expo);
  opacity: 0.8;
}

.bar-chart {
  display: flex;
  gap: var(--space-5);
  align-items: end;
  height: 280px;
  padding: var(--space-5);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.bar-container {
  width: 100%;
  height: 200px;
  display: flex;
  align-items: end;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px 12px 0 0;
  overflow: hidden;
  position: relative;
}

.bar-fill {
  width: 100%;
  border-radius: 8px 8px 0 0;
  transition: height var(--duration-700) var(--ease-out-expo);
  position: relative;
  overflow: hidden;
  min-height: 6px;
  box-shadow: 
    0 0 20px currentColor,
    inset 0 2px 0 rgba(255, 255, 255, 0.2);
}

.bar-shimmer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(0deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: bar-cosmic-shine 3s ease-in-out infinite;
}

@keyframes bar-cosmic-shine {
  0% { transform: translateY(100%); opacity: 0; }
  50% { opacity: 1; }
  100% { transform: translateY(-100%); opacity: 0; }
}

.bar-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
  text-align: center;
}

.bar-value {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 800;
  color: var(--primary-300);
  background: rgba(59, 130, 246, 0.1);
  padding: var(--space-2) var(--space-3);
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.summary-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
}

.summary-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-6);
  background: rgba(255, 255, 255, 0.04);
  border-radius: 20px;
  text-align: center;
  transition: all var(--duration-300);
  border: 1px solid rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
}

.summary-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-cosmic);
  opacity: 0.5;
}

.summary-item:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: scale(1.05);
  border-color: rgba(255, 255, 255, 0.1);
}

.summary-icon {
  font-size: 2.5rem;
  animation: summary-icon-glow 2s ease-in-out infinite alternate;
}

@keyframes summary-icon-glow {
  0% { filter: brightness(1); }
  100% { filter: brightness(1.3); }
}

.summary-label {
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
  font-size: 1rem;
}

.summary-value {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 900;
  color: white;
  background: var(--gradient-cosmic);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.performance-dashboard {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-10);
}

.performance-metrics {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.metric-card-large {
  background: var(--glass-ultra);
  backdrop-filter: blur(35px);
  border: 2px solid var(--glass-border-light);
  border-radius: 28px;
  padding: var(--space-10);
  text-align: center;
  box-shadow: var(--shadow-ethereal);
  position: relative;
  overflow: hidden;
}

.metric-card-large::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--gradient-forest);
  opacity: 0.8;
}

.circular-progress {
  position: relative;
  display: inline-block;
  margin-bottom: var(--space-8);
}

.progress-ring {
  transform: rotate(-90deg);
}

.progress-ring-fill {
  transition: stroke-dasharray var(--duration-1000) var(--ease-out-expo);
  filter: drop-shadow(0 0 12px rgba(16, 185, 129, 0.6));
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.progress-number {
  display: block;
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 900;
  color: white;
  background: var(--gradient-forest);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.progress-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 700;
}

.metric-info h3 {
  font-size: 1.6rem;
  font-weight: 800;
  color: white;
  margin-bottom: var(--space-3);
  font-family: var(--font-display);
}

.metric-info p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1rem;
  font-weight: 500;
}

.performance-insights {
  background: var(--glass-ultra);
  backdrop-filter: blur(35px);
  border: 2px solid var(--glass-border-light);
  border-radius: 24px;
  padding: var(--space-8);
  box-shadow: var(--shadow-ethereal);
}

.performance-insights h3 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: var(--space-6);
  background: var(--gradient-cosmic);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.insights-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.insight-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-5);
  border-radius: 16px;
  border-left: 4px solid var(--primary-500);
  transition: all var(--duration-300);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.insight-item.positive {
  background: rgba(16, 185, 129, 0.08);
  border-left-color: var(--emerald-500);
  border-color: rgba(16, 185, 129, 0.1);
}

.insight-item.negative {
  background: rgba(239, 68, 68, 0.08);
  border-left-color: var(--rose-500);
  border-color: rgba(239, 68, 68, 0.1);
}

.insight-item.neutral {
  background: rgba(59, 130, 246, 0.08);
  border-left-color: var(--primary-500);
  border-color: rgba(59, 130, 246, 0.1);
}

.insight-item:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateX(var(--space-3));
  border-color: rgba(255, 255, 255, 0.1);
}

.insight-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
  margin-top: var(--space-1);
}

.insight-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
  line-height: 1.6;
  font-weight: 600;
}

.insights-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
}

.insight-card {
  text-align: center;
  padding: var(--space-6);
  background: rgba(255, 255, 255, 0.04);
  border-radius: 20px;
  border: 2px solid rgba(255, 255, 255, 0.08);
  transition: all var(--duration-300);
  position: relative;
  overflow: hidden;
}

.insight-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-cosmic);
  opacity: 0.6;
}

.insight-card:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.15);
  box-shadow: var(--shadow-lg);
}

.insight-metric {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 900;
  color: white;
  margin-bottom: var(--space-3);
  background: var(--gradient-cosmic);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.insight-label {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
  margin-bottom: var(--space-3);
}

.insight-trend {
  font-size: 0.85rem;
  font-weight: 800;
  padding: var(--space-2) var(--space-4);
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.insight-trend.up {
  background: rgba(16, 185, 129, 0.2);
  color: #4ade80;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.insight-trend.stable {
  background: rgba(245, 158, 11, 0.2);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.insight-trend.down {
  background: rgba(239, 68, 68, 0.2);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

/* Mobile Responsiveness */
@media (max-width: 1400px) {
  .overview-grid,
  .performance-dashboard {
    grid-template-columns: 1fr;
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1200px) {
  .analytics-header {
    flex-direction: column;
    gap: var(--space-8);
    text-align: center;
  }
  
  .header-main h1 {
    font-size: 2.5rem;
  }
  
  .timeframe-controls {
    justify-content: center;
  }
  
  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .chart-navigation {
    flex-wrap: wrap;
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .analytics-header {
    padding: var(--space-8);
  }
  
  .header-main h1 {
    font-size: 2rem;
  }
  
  .header-main p {
    font-size: 1rem;
  }
  
  .kpi-grid {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }
  
  .kpi-card {
    padding: var(--space-6);
  }
  
  .kpi-icon {
    font-size: 2.5rem;
  }
  
  .kpi-content h3 {
    font-size: 2.2rem;
  }
  
  .chart-nav-btn {
    min-width: 80px;
    padding: var(--space-3);
  }
  
  .nav-label {
    display: none;
  }
  
  .nav-icon {
    font-size: 2rem;
  }
  
  .summary-stats {
    grid-template-columns: 1fr;
  }
  
  .insights-grid {
    grid-template-columns: 1fr;
  }
  
  .chart-header,
  .chart-body {
    padding: var(--space-6);
  }
}

@media (max-width: 640px) {
  .bar-chart {
    height: 200px;
    gap: var(--space-3);
  }
  
  .bar-container {
    height: 120px;
  }
  
  .insight-card {
    padding: var(--space-5);
  }
  
  .insight-metric {
    font-size: 2rem;
  }
  
  .timeframe-controls {
    flex-direction: column;
    gap: var(--space-3);
  }
}

@media (max-width: 480px) {
  .header-main h1 {
    font-size: 1.8rem;
  }
  
  .kpi-card {
    flex-direction: column;
    text-align: center;
    padding: var(--space-5);
  }
  
  .kpi-icon {
    font-size: 2rem;
    margin-bottom: var(--space-3);
  }
  
  .chart-item-advanced {
    flex-direction: column;
    text-align: center;
    gap: var(--space-3);
  }
  
  .chart-content {
    flex-direction: column;
    gap: var(--space-2);
  }
}

/* Accessibility and Performance */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

@media (prefers-contrast: high) {
  .chart-card,
  .kpi-card,
  .performance-insights {
    border-width: 3px;
  }
  
  .insight-trend {
    border-width: 2px;
  }
}

.analytics-dashboard *:focus-visible {
  outline: 3px solid var(--primary-400) !important;
  outline-offset: 2px !important;
  border-radius: 8px !important;
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const existingStyle = document.querySelector('#analytics-ultimate-styles');
  if (!existingStyle) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'analytics-ultimate-styles';
    styleSheet.textContent = analyticsStyles;
    document.head.appendChild(styleSheet);
  }
}