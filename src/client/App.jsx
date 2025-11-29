import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import PersonalDashboard from './components/PersonalDashboard.jsx';
import MeetingManager from './components/MeetingManager.jsx';
import ActionItemManager from './components/ActionItemManager.jsx';
import DecisionManager from './components/DecisionManager.jsx';
import Analytics from './components/Analytics.jsx';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [userSysId, setUserSysId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCurrentUser();
  }, []);

  const getCurrentUser = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Get current user information
      const response = await fetch('/api/now/table/sys_user?sysparm_query=user_name=javascript:gs.getUserName()^ORsys_id=javascript:gs.getUserID()&sysparm_limit=1&sysparm_display_value=all', {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.status}`);
      }

      const data = await response.json();
      const userData = data.result?.[0];
      
      if (userData) {
        setUser(userData);
        setUserSysId(typeof userData.sys_id === 'object' ? userData.sys_id.value : userData.sys_id);
      } else {
        // Fallback for demo purposes
        setUser({ 
          name: 'Demo User', 
          user_name: 'demo.user',
          first_name: 'Demo',
          last_name: 'User',
          email: 'demo.user@company.com'
        });
        setUserSysId('demo-user-id');
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setError(`Failed to load user data: ${error.message}`);
      // Set fallback user
      setUser({ 
        name: 'System User', 
        user_name: 'system.user',
        first_name: 'System',
        last_name: 'User',
        email: 'system.user@company.com'
      });
      setUserSysId('system-user-id');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    // Add smooth transition effect
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.style.opacity = '0.7';
      setTimeout(() => {
        mainContent.style.opacity = '1';
      }, 150);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">
          <h2>Initializing Quantum Interface...</h2>
          <p>Loading Meeting Tracker Pro</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Connection Error</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={getCurrentUser}>
          Retry Connection
        </button>
      </div>
    );
  }

  const renderActiveComponent = () => {
    const commonProps = { user, userSysId };
    
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard {...commonProps} />;
      case 'personal':
        return <PersonalDashboard {...commonProps} />;
      case 'meetings':
        return <MeetingManager {...commonProps} />;
      case 'actions':
        return <ActionItemManager {...commonProps} />;
      case 'decisions':
        return <DecisionManager {...commonProps} />;
      case 'analytics':
        return <Analytics {...commonProps} />;
      default:
        return <Dashboard {...commonProps} />;
    }
  };

  return (
    <div className="app">
      <div className="quantum-background"></div>
      <Header 
        user={user} 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
      />
      <main className="main-content">
        <div className="content-wrapper">
          {renderActiveComponent()}
        </div>
      </main>
    </div>
  );
}