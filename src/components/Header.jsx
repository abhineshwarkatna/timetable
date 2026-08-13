import React, { useState } from 'react';
import { Search, Bell, Menu, Check } from 'lucide-react';

const Header = ({ 
  profile, 
  setCurrentPage, 
  searchQuery, 
  setSearchQuery, 
  notifications, 
  setNotifications, 
  setSidebarOpen 
}) => {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  // Dynamic greeting based on current local time
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return `Good Morning, ${profile.name} 👋`;
    if (hours < 17) return `Good Afternoon, ${profile.name} 👋`;
    return `Good Evening, ${profile.name} 👋`;
  };

  const getFormattedDate = () => {
    const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setShowNotifDropdown(false);
  };

  const toggleNotifItem = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <header className="header">
      {/* Mobile hamburger button */}
      <button 
        className="mobile-menu-btn" 
        onClick={() => setSidebarOpen(true)}
        style={{ display: 'none', marginRight: '16px' }}
      >
        <Menu size={22} />
      </button>

      <div className="header-left">
        <h2>{getGreeting()}</h2>
        <span>{getFormattedDate()}</span>
      </div>

      <div className="header-right">
        {/* Search */}
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button 
            className="notification-trigger"
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifDropdown && (
            <div className="notification-dropdown">
              <div className="notif-header">
                <h4>Notifications</h4>
                {unreadCount > 0 && (
                  <button className="notif-clear-btn" onClick={markAllAsRead}>
                    Mark all read
                  </button>
                )}
                {notifications.length > 0 && (
                  <button className="notif-clear-btn" onClick={clearAllNotifications} style={{ marginLeft: '10px', color: 'var(--danger)' }}>
                    Clear
                  </button>
                )}
              </div>
              <div className="notif-list">
                {notifications.length === 0 ? (
                  <div className="notif-empty">No new notifications</div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`notif-item ${notif.read ? '' : 'unread'}`}
                      onClick={() => toggleNotifItem(notif.id)}
                    >
                      <span className="notif-text">{notif.text}</span>
                      <span className="notif-time">{notif.date}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile snippet header */}
        <div className="user-profile-header" onClick={() => setCurrentPage('profile')}>
          <div className="avatar">
            {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="user-info-text">
            <span className="user-name-h">{profile.name}</span>
            <span className="user-role-h">{profile.title}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
