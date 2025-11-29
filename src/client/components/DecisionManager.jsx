import React, { useState, useEffect } from 'react';
import { DecisionService } from '../services/DecisionService.js';
import { MeetingService } from '../services/MeetingService.js';
import './DecisionManager.css';

// Helper Functions
const getImpactIcon = (impact) => {
  switch (impact) {
    case 'low': return '🟢';
    case 'medium': return '🟡';
    case 'high': return '🟠';
    case 'critical': return '🔴';
    default: return '⚪';
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'proposed': return '💭';
    case 'approved': return '✅';
    case 'implemented': return '🚀';
    case 'rejected': return '❌';
    case 'on_hold': return '⏸️';
    default: return '📌';
  }
};

function DecisionForm({ decision, meetings, userSysId, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    decision_title: '',
    decision_description: '',
    meeting: '',
    decision_date: new Date().toISOString().slice(0, 16),
    rationale: '',
    impact: 'medium',
    status: 'proposed',
    stakeholders_affected: '',
    is_reversible: true,
    follow_up_required: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [activeTab, setActiveTab] = useState('basic');

  useEffect(() => {
    if (decision) {
      const decisionDateTime = typeof decision.decision_date === 'object' ? 
        decision.decision_date.value : decision.decision_date;
      const formattedDateTime = decisionDateTime ? 
        new Date(decisionDateTime).toISOString().slice(0, 16) : '';

      setFormData({
        decision_title: typeof decision.decision_title === 'object' ? 
          decision.decision_title.display_value : decision.decision_title || '',
        decision_description: typeof decision.decision_description === 'object' ? 
          decision.decision_description.display_value : decision.decision_description || '',
        meeting: typeof decision.meeting === 'object' ? 
          decision.meeting.value : decision.meeting || '',
        decision_date: formattedDateTime || new Date().toISOString().slice(0, 16),
        rationale: typeof decision.rationale === 'object' ? 
          decision.rationale.display_value : decision.rationale || '',
        impact: typeof decision.impact === 'object' ? 
          decision.impact.value : decision.impact || 'medium',
        status: typeof decision.status === 'object' ? 
          decision.status.value : decision.status || 'proposed',
        stakeholders_affected: typeof decision.stakeholders_affected === 'object' ? 
          decision.stakeholders_affected.display_value : decision.stakeholders_affected || '',
        is_reversible: decision.is_reversible === 'true' || decision.is_reversible === true,
        follow_up_required: decision.follow_up_required === 'true' || decision.follow_up_required === true
      });
    }
  }, [decision]);

  const validateForm = () => {
    const errors = {};
    
    if (!formData.decision_title.trim()) {
      errors.decision_title = 'Decision title is required';
    }
    
    if (!formData.meeting) {
      errors.meeting = 'Please select the related meeting';
    }
    
    if (!formData.decision_date) {
      errors.decision_date = 'Decision date is required';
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
    
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const formTabs = [
    { id: 'basic', label: 'Basic Info', icon: '📝' },
    { id: 'details', label: 'Details', icon: '🔍' },
    { id: 'impact', label: 'Impact', icon: '💥' }
  ];

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal ultimate-decision-modal">
        <div className="card-header">
          <div className="modal-header">
            <h2 className="card-title">
              {decision ? '✏️ Edit Decision' : '⚖️ Record New Decision'}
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
          
          {/* Form Navigation Tabs */}
          <div className="form-tabs">
            {formTabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`form-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="card-body">
          <form onSubmit={handleSubmit} noValidate>
            {activeTab === 'basic' && (
              <div className="form-tab-content">
                <div className="form-group">
                  <label className="form-label">Decision Title *</label>
                  <input
                    type="text"
                    className={`form-input ${validationErrors.decision_title ? 'error' : ''}`}
                    value={formData.decision_title}
                    onChange={(e) => handleInputChange('decision_title', e.target.value)}
                    placeholder="Enter a clear, concise decision title"
                    required
                  />
                  {validationErrors.decision_title && (
                    <div className="field-error">{validationErrors.decision_title}</div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Decision Description</label>
                  <textarea
                    className="form-input form-textarea"
                    value={formData.decision_description}
                    onChange={(e) => handleInputChange('decision_description', e.target.value)}
                    placeholder="Provide comprehensive details about the decision"
                    rows="4"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">Related Meeting *</label>
                    <select
                      className={`form-input form-select ${validationErrors.meeting ? 'error' : ''}`}
                      value={formData.meeting}
                      onChange={(e) => handleInputChange('meeting', e.target.value)}
                      required
                    >
                      <option value="">🏢 Select Meeting Context</option>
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
                            {meetingDate && ` - ${new Date(meetingDate).toLocaleDateString()}`}
                          </option>
                        );
                      })}
                    </select>
                    {validationErrors.meeting && (
                      <div className="field-error">{validationErrors.meeting}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Decision Date & Time *</label>
                    <input
                      type="datetime-local"
                      className={`form-input ${validationErrors.decision_date ? 'error' : ''}`}
                      value={formData.decision_date}
                      onChange={(e) => handleInputChange('decision_date', e.target.value)}
                      required
                    />
                    {validationErrors.decision_date && (
                      <div className="field-error">{validationErrors.decision_date}</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="form-tab-content">
                <div className="form-group">
                  <label className="form-label">Rationale & Reasoning</label>
                  <textarea
                    className="form-input form-textarea"
                    value={formData.rationale}
                    onChange={(e) => handleInputChange('rationale', e.target.value)}
                    placeholder="Explain the reasoning behind this decision"
                    rows="5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">Impact Level</label>
                    <select
                      className="form-input form-select"
                      value={formData.impact}
                      onChange={(e) => handleInputChange('impact', e.target.value)}
                    >
                      <option value="low">🟢 Low Impact</option>
                      <option value="medium">🟡 Medium Impact</option>
                      <option value="high">🟠 High Impact</option>
                      <option value="critical">🔴 Critical Impact</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Decision Status</label>
                    <select
                      className="form-input form-select"
                      value={formData.status}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                    >
                      <option value="proposed">💭 Proposed</option>
                      <option value="approved">✅ Approved</option>
                      <option value="implemented">🚀 Implemented</option>
                      <option value="rejected">❌ Rejected</option>
                      <option value="on_hold">⏸️ On Hold</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'impact' && (
              <div className="form-tab-content">
                <div className="form-group">
                  <label className="form-label">Stakeholders Affected</label>
                  <textarea
                    className="form-input form-textarea"
                    value={formData.stakeholders_affected}
                    onChange={(e) => handleInputChange('stakeholders_affected', e.target.value)}
                    placeholder="Who will be impacted by this decision? List teams, departments, or individuals."
                    rows="4"
                  />
                </div>

                <div className="decision-properties-form">
                  <div className="property-group">
                    <label className="checkbox-label-advanced">
                      <input
                        type="checkbox"
                        className="checkbox-input-advanced"
                        checked={formData.is_reversible}
                        onChange={(e) => handleInputChange('is_reversible', e.target.checked)}
                      />
                      <div className="checkbox-custom">
                        <span className="checkbox-icon">✓</span>
                      </div>
                      <div className="checkbox-content">
                        <strong>This decision is reversible</strong>
                        <p>Can be undone or changed if needed</p>
                      </div>
                    </label>
                  </div>

                  <div className="property-group">
                    <label className="checkbox-label-advanced">
                      <input
                        type="checkbox"
                        className="checkbox-input-advanced"
                        checked={formData.follow_up_required}
                        onChange={(e) => handleInputChange('follow_up_required', e.target.checked)}
                      />
                      <div className="checkbox-custom">
                        <span className="checkbox-icon">✓</span>
                      </div>
                      <div className="checkbox-content">
                        <strong>Follow-up action required</strong>
                        <p>This decision needs monitoring or additional steps</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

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
                    {decision ? 'Updating...' : 'Recording...'}
                  </>
                ) : (
                  <>
                    <span className="btn-icon">{decision ? '💾' : '⚖️'}</span>
                    {decision ? 'Update Decision' : 'Record Decision'}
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

export default function DecisionManager({ user, userSysId }) {
  const [decisions, setDecisions] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingDecision, setEditingDecision] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);

  const decisionService = new DecisionService();
  const meetingService = new MeetingService();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [decisionsData, meetingsData] = await Promise.all([
        decisionService.list().catch(err => {
          console.error('Failed to load decisions:', err);
          return [];
        }),
        meetingService.list().catch(err => {
          console.error('Failed to load meetings:', err);
          return [];
        })
      ]);
      
      setDecisions(decisionsData);
      setMeetings(meetingsData);
    } catch (error) {
      console.error('Error loading data:', error);
      setError('Failed to load decisions data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filterCategories = [
    { 
      id: 'all', 
      label: 'All Decisions', 
      icon: '⚖️', 
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      description: 'Complete overview'
    },
    { 
      id: 'recent', 
      label: 'Recent', 
      icon: '🕒', 
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      description: 'Last 7 days'
    },
    { 
      id: 'high-impact', 
      label: 'High Impact', 
      icon: '💥', 
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      description: 'Critical decisions'
    },
    { 
      id: 'pending', 
      label: 'Pending', 
      icon: '⏳', 
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      description: 'Awaiting approval'
    },
    { 
      id: 'implemented', 
      label: 'Implemented', 
      icon: '✅', 
      gradient: 'linear-gradient(135deg, #4ecdc4 0%, #56ab2f 100%)',
      description: 'Successfully executed'
    },
    { 
      id: 'my-decisions', 
      label: 'My Decisions', 
      icon: '👤', 
      gradient: 'linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)',
      description: 'Created by you'
    }
  ];

  const getFilteredDecisions = () => {
    let filtered = decisions.filter(decision => {
      const searchableText = [
        typeof decision.decision_title === 'object' ? decision.decision_title.display_value : decision.decision_title,
        typeof decision.decision_description === 'object' ? decision.decision_description.display_value : decision.decision_description,
        typeof decision.rationale === 'object' ? decision.rationale.display_value : decision.rationale
      ].join(' ').toLowerCase();
      
      const matchesSearch = !searchTerm || searchableText.includes(searchTerm.toLowerCase());
      
      const status = typeof decision.status === 'object' ? decision.status.value : decision.status;
      const impact = typeof decision.impact === 'object' ? decision.impact.value : decision.impact;
      const decisionMaker = typeof decision.decision_maker === 'object' ? 
        decision.decision_maker.value : decision.decision_maker;
      const decisionDate = typeof decision.decision_date === 'object' ? 
        decision.decision_date.value : decision.decision_date;
      
      let matchesFilter = true;
      
      switch (activeFilter) {
        case 'recent':
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          matchesFilter = decisionDate && new Date(decisionDate) >= weekAgo;
          break;
        case 'high-impact':
          matchesFilter = ['high', 'critical'].includes(impact);
          break;
        case 'pending':
          matchesFilter = ['proposed', 'on_hold'].includes(status);
          break;
        case 'implemented':
          matchesFilter = ['approved', 'implemented'].includes(status);
          break;
        case 'my-decisions':
          matchesFilter = decisionMaker === userSysId;
          break;
      }
      
      return matchesSearch && matchesFilter;
    });

    return filtered.sort((a, b) => {
      const aDate = typeof a.decision_date === 'object' ? a.decision_date.value : a.decision_date;
      const bDate = typeof b.decision_date === 'object' ? b.decision_date.value : b.decision_date;
      return new Date(bDate) - new Date(aDate);
    });
  };

  const handleSubmit = async (formData) => {
    try {
      if (!formData.decision_maker && userSysId) {
        formData.decision_maker = userSysId;
      }

      if (editingDecision) {
        const sysId = typeof editingDecision.sys_id === 'object' ? 
          editingDecision.sys_id.value : editingDecision.sys_id;
        await decisionService.update(sysId, formData);
        showNotification('Decision updated successfully! ⚖️', 'success');
      } else {
        await decisionService.create(formData);
        showNotification('Decision recorded successfully! 🎉', 'success');
      }
      
      setShowForm(false);
      setEditingDecision(null);
      loadData();
    } catch (error) {
      console.error('Error saving decision:', error);
      showNotification('Failed to save decision. Please try again.', 'error');
    }
  };

  const handleEdit = (decision) => {
    setEditingDecision(decision);
    setShowForm(true);
  };

  const handleDelete = async (decision) => {
    const title = typeof decision.decision_title === 'object' ? 
      decision.decision_title.display_value : decision.decision_title;
    if (window.confirm(`Are you sure you want to delete the decision "${title}"? This action cannot be undone.`)) {
      try {
        const sysId = typeof decision.sys_id === 'object' ? 
          decision.sys_id.value : decision.sys_id;
        await decisionService.delete(sysId);
        showNotification('Decision deleted successfully!', 'success');
        loadData();
      } catch (error) {
        console.error('Error deleting decision:', error);
        showNotification('Failed to delete decision. Please try again.', 'error');
      }
    }
  };

  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `ultimate-notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-icon">${type === 'success' ? '🎉' : '❌'}</div>
        <div class="notification-message">${message}</div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(120%)';
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">
          <h2>Loading Decisions...</h2>
          <p>Analyzing decision data streams</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Decision Loading Error</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>
          🔄 Retry Loading
        </button>
      </div>
    );
  }

  const filteredDecisions = getFilteredDecisions();
  const activeFilterData = filterCategories.find(f => f.id === activeFilter);

  return (
    <div className="decision-manager-ultimate fade-in">
      {/* Revolutionary Header */}
      <div className="ultimate-header">
        <div className="header-primary">
          <div className="title-section">
            <h1>⚖️ Decision Intelligence Center</h1>
            <p>Record, track, and analyze all critical decisions with advanced insights and quantum-level precision</p>
          </div>
          <div className="header-controls">
            <div className="view-toggle">
              <button 
                className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
                onClick={() => setViewMode('cards')}
                title="Card view"
              >
                <span className="view-icon">▦</span>
              </button>
              <button 
                className={`view-btn ${viewMode === 'timeline' ? 'active' : ''}`}
                onClick={() => setViewMode('timeline')}
                title="Timeline view"
              >
                <span className="view-icon">📊</span>
              </button>
            </div>
            <button 
              className="btn btn-primary btn-lg ultimate-create-btn"
              onClick={() => {
                setEditingDecision(null);
                setShowForm(true);
              }}
            >
              <span className="btn-icon">⚖️</span>
              Record Decision
            </button>
          </div>
        </div>
      </div>

      {/* Revolutionary Filter System */}
      <div className="ultimate-filter-system">
        <div className="filter-categories-grid">
          {filterCategories.map(category => {
            const count = decisions.filter(decision => {
              const status = typeof decision.status === 'object' ? decision.status.value : decision.status;
              const impact = typeof decision.impact === 'object' ? decision.impact.value : decision.impact;
              const decisionMaker = typeof decision.decision_maker === 'object' ? 
                decision.decision_maker.value : decision.decision_maker;
              const decisionDate = typeof decision.decision_date === 'object' ? 
                decision.decision_date.value : decision.decision_date;
              
              switch (category.id) {
                case 'all': return true;
                case 'recent':
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return decisionDate && new Date(decisionDate) >= weekAgo;
                case 'high-impact':
                  return ['high', 'critical'].includes(impact);
                case 'pending':
                  return ['proposed', 'on_hold'].includes(status);
                case 'implemented':
                  return ['approved', 'implemented'].includes(status);
                case 'my-decisions':
                  return decisionMaker === userSysId;
                default:
                  return false;
              }
            }).length;

            const isActive = activeFilter === category.id;

            return (
              <div
                key={category.id}
                className={`filter-category ${isActive ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.id)}
                style={{
                  '--category-gradient': category.gradient,
                  '--category-shadow': isActive ? `0 0 40px rgba(139, 92, 246, 0.4)` : 'none'
                }}
              >
                <div className="category-background"></div>
                <div className="category-content">
                  <div className="category-header">
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-count">{count}</span>
                  </div>
                  <h3 className="category-title">{category.label}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>
                <div className="category-glow"></div>
              </div>
            );
          })}
        </div>

        <div className="search-controls">
          <div className="advanced-search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search decisions, descriptions, rationale..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="clear-search-btn"
                onClick={() => setSearchTerm('')}
                title="Clear search"
              >
                <span>✕</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-info">
          <h2 className="results-title">
            {activeFilterData.icon} {activeFilterData.label}
          </h2>
          <p className="results-count">
            {filteredDecisions.length} {filteredDecisions.length === 1 ? 'decision' : 'decisions'}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>
      </div>

      {/* Decision Content */}
      {filteredDecisions.length === 0 ? (
        <div className="ultimate-empty-state">
          <div className="empty-visual">
            <div className="empty-icon-circle">
              <span className="empty-icon">
                {activeFilter === 'all' ? '⚖️' : activeFilterData.icon}
              </span>
            </div>
            <div className="empty-particles">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>
          </div>
          <div className="empty-content">
            <h2>
              {activeFilter === 'all' ? 'Ready to Make Decisions!' :
               activeFilter === 'implemented' ? 'All Set!' :
               `No ${activeFilterData.label}`}
            </h2>
            <p>
              {activeFilter === 'all' 
                ? 'Start documenting your team\'s important decisions for better accountability and tracking.'
                : activeFilter === 'implemented'
                ? 'All your decisions have been implemented successfully!'
                : `No decisions found in the ${activeFilterData.label.toLowerCase()} category.`
              }
            </p>
            {activeFilter === 'all' && (
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => setShowForm(true)}
              >
                <span className="btn-icon">🚀</span>
                Record First Decision
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={`decisions-container ${viewMode}-view`}>
          {viewMode === 'cards' ? (
            <div className="decisions-grid-ultimate">
              {filteredDecisions.map(decision => {
                const title = typeof decision.decision_title === 'object' ? 
                  decision.decision_title.display_value : decision.decision_title;
                const description = typeof decision.decision_description === 'object' ? 
                  decision.decision_description.display_value : decision.decision_description;
                const decisionMaker = typeof decision.decision_maker === 'object' ? 
                  decision.decision_maker.display_value : decision.decision_maker;
                const decisionDate = typeof decision.decision_date === 'object' ? 
                  decision.decision_date.display_value : decision.decision_date;
                const impact = typeof decision.impact === 'object' ? 
                  decision.impact.display_value : decision.impact;
                const impactValue = typeof decision.impact === 'object' ? 
                  decision.impact.value : decision.impact;
                const status = typeof decision.status === 'object' ? 
                  decision.status.display_value : decision.status;
                const statusValue = typeof decision.status === 'object' ? 
                  decision.status.value : decision.status;
                const rationale = typeof decision.rationale === 'object' ? 
                  decision.rationale.display_value : decision.rationale;
                const stakeholders = typeof decision.stakeholders_affected === 'object' ? 
                  decision.stakeholders_affected.display_value : decision.stakeholders_affected;
                const isReversible = decision.is_reversible === 'true' || decision.is_reversible === true;
                const followUpRequired = decision.follow_up_required === 'true' || decision.follow_up_required === true;

                return (
                  <div 
                    key={decision.sys_id.value || decision.sys_id} 
                    className={`ultimate-decision-card impact-${impactValue} status-${statusValue?.replace('_', '-')}`}
                  >
                    <div className="decision-card-header">
                      <div className="decision-title-section">
                        <h3 className="decision-title">{title || 'Untitled Decision'}</h3>
                        <div className="decision-metadata">
                          <span className="decision-date">
                            📅 {decisionDate ? new Date(decisionDate).toLocaleDateString() : 'No date'}
                          </span>
                        </div>
                      </div>
                      <div className="decision-badges">
                        <span className={`impact-badge impact-${impactValue}`}>
                          {getImpactIcon(impactValue)} {impact || 'Medium'}
                        </span>
                        <span className={`status-badge-ultimate status-${statusValue?.replace('_', '-')}`}>
                          {getStatusIcon(statusValue)} {status || 'Proposed'}
                        </span>
                      </div>
                    </div>

                    <div className="decision-card-body">
                      <div className="decision-maker-info">
                        <span className="maker-icon">👤</span>
                        <span className="maker-name">{decisionMaker || 'Unknown'}</span>
                      </div>

                      {description && (
                        <div className="decision-description">
                          <p>{description}</p>
                        </div>
                      )}

                      {rationale && (
                        <div className="decision-rationale">
                          <div className="rationale-label">
                            <span className="rationale-icon">💡</span>
                            <strong>Rationale:</strong>
                          </div>
                          <p>{rationale}</p>
                        </div>
                      )}

                      {stakeholders && (
                        <div className="decision-stakeholders">
                          <div className="stakeholders-label">
                            <span className="stakeholders-icon">👥</span>
                            <strong>Stakeholders:</strong>
                          </div>
                          <p>{stakeholders}</p>
                        </div>
                      )}

                      <div className="decision-properties">
                        {isReversible && (
                          <div className="property-tag reversible">
                            <span className="property-icon">🔄</span>
                            <span>Reversible</span>
                          </div>
                        )}
                        {followUpRequired && (
                          <div className="property-tag follow-up">
                            <span className="property-icon">📋</span>
                            <span>Follow-up Required</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="decision-card-footer">
                      <div className="decision-actions">
                        <button 
                          className="decision-action-btn edit"
                          onClick={() => handleEdit(decision)}
                          title="Edit decision"
                        >
                          <span className="action-icon">✏️</span>
                          <span className="action-text">Edit</span>
                        </button>
                        <button 
                          className="decision-action-btn delete"
                          onClick={() => handleDelete(decision)}
                          title="Delete decision"
                        >
                          <span className="action-icon">🗑️</span>
                          <span className="action-text">Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="decisions-timeline">
              {filteredDecisions.map((decision, index) => {
                const title = typeof decision.decision_title === 'object' ? 
                  decision.decision_title.display_value : decision.decision_title;
                const decisionDate = typeof decision.decision_date === 'object' ? 
                  decision.decision_date.display_value : decision.decision_date;
                const impact = typeof decision.impact === 'object' ? 
                  decision.impact.display_value : decision.impact;
                const status = typeof decision.status === 'object' ? 
                  decision.status.display_value : decision.status;

                return (
                  <div key={decision.sys_id.value || decision.sys_id} className="timeline-decision-item">
                    <div className="timeline-connector">
                      <div className="timeline-dot"></div>
                      {index < filteredDecisions.length - 1 && <div className="timeline-line"></div>}
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-date">
                        {decisionDate ? new Date(decisionDate).toLocaleDateString() : 'No date'}
                      </div>
                      <div className="timeline-card">
                        <h3>{title || 'Untitled Decision'}</h3>
                        <div className="timeline-meta">
                          <span className={`timeline-impact impact-${impact?.toLowerCase()}`}>
                            {impact || 'Medium'}
                          </span>
                          <span className={`timeline-status status-${status?.toLowerCase().replace(' ', '-')}`}>
                            {status || 'Proposed'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {showForm && (
        <DecisionForm 
          decision={editingDecision}
          meetings={meetings}
          userSysId={userSysId}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingDecision(null);
          }}
        />
      )}
    </div>
  );
}