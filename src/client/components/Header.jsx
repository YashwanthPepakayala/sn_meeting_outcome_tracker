import React from 'react';
import './Header.css';

export default function Header({ user, activeTab, onTabChange }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'personal', label: 'My Tasks', icon: '👤' },
    { id: 'meetings', label: 'Meetings', icon: '🏢' },
    { id: 'actions', label: 'Actions', icon: '✅' },
    { id: 'decisions', label: 'Decisions', icon: '⚖️' },
    { id: 'analytics', label: 'Analytics', icon: '📈' }
  ];

  const userName = typeof user?.name === 'object' ? 
    user.name.display_value : 
    user?.name || 'User';
    
  const userEmail = typeof user?.email === 'object' ? 
    user.email.display_value : 
    user?.email || '';

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ')
      .map(n => n.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="brand-icon">🎯</div>
          <div className="brand-text">
            <h1>Meeting Tracker Pro</h1>
            <p>Quantum Outcome Management</p>
          </div>
        </div>

        <nav className="header-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
              aria-label={`Switch to ${tab.label}`}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
              {tab.id === 'personal' && (
                <div className="personal-indicator"></div>
              )}
            </button>
          ))}
        </nav>

        <div className="header-user">
          <div className="user-info">
            <span className="user-name">{userName}</span>
            {userEmail && (
              <span className="user-email">{userEmail}</span>
            )}
          </div>
          <div className="user-avatar">
            {getInitials(userName)}
          </div>
        </div>
      </div>
    </header>
  );
}