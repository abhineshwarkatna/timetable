import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  FolderGit2, 
  Target, 
  Calendar, 
  Timer, 
  BarChart3, 
  User, 
  Settings, 
  Sun, 
  Moon,
  X
} from 'lucide-react';

const Sidebar = ({ currentPage, setCurrentPage, theme, toggleTheme, sidebarOpen, setSidebarOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'kanban', label: 'Kanban', icon: CheckSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'pomodoro', label: 'Pomodoro', icon: Timer },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNav = (pageId) => {
    setCurrentPage(pageId);
    setSidebarOpen(false); // Close sidebar on mobile navigation
  };

  return (
    <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <span style={{ fontSize: '1.5rem' }}>⚡</span>
        <h1>FocusFlow</h1>
        <button 
          className="mobile-menu-btn" 
          onClick={() => setSidebarOpen(false)}
          style={{ marginLeft: 'auto', display: 'block' }}
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`sidebar-item ${currentPage === item.id ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <button onClick={toggleTheme} className="theme-toggle-btn">
          {theme === 'light' ? (
            <>
              <Moon size={16} />
              <span>Dark Mode</span>
            </>
          ) : (
            <>
              <Sun size={16} />
              <span>Light Mode</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
