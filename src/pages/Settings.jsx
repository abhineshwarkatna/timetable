import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Download, RotateCcw } from 'lucide-react';

const Settings = ({ 
  profile, 
  setProfile, 
  theme, 
  toggleTheme, 
  resetWorkspaceData, 
  triggerToast 
}) => {
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [email, setEmail] = useState(profile.email);

  const [reminders, setReminders] = useState(true);
  const [alerts, setAlerts] = useState(true);
  const [summary, setSummary] = useState(true);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setProfile(prev => ({
      ...prev,
      name: name.trim(),
      title: title.trim(),
      email: email.trim()
    }));
    triggerToast('✅ Profile updated successfully!', 'success');
  };

  const handleExportData = () => {
    const data = {
      tasks: JSON.parse(localStorage.getItem('focusflow_tasks') || '[]'),
      projects: JSON.parse(localStorage.getItem('focusflow_projects') || '[]'),
      goals: JSON.parse(localStorage.getItem('focusflow_goals') || '[]'),
      profile: JSON.parse(localStorage.getItem('focusflow_profile') || '{}'),
      achievements: JSON.parse(localStorage.getItem('focusflow_achievements') || '[]'),
      notifications: JSON.parse(localStorage.getItem('focusflow_notifications') || '[]'),
      theme: localStorage.getItem('focusflow_theme') || 'light'
    };

    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'focusflow_backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerToast('💾 Data backup exported successfully!', 'success');
  };

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title */}
      <div className="page-header-actions" style={{ marginBottom: '24px' }}>
        <div className="page-title">
          <h1>Workspace Settings</h1>
          <p>Configure personal profiles, system notification settings, and data exports.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Profile configuration Form */}
        <form onSubmit={handleSaveProfile} className="settings-box">
          <h3 style={{ marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SettingsIcon size={18} />
            Edit Profile Info
          </h3>

          <div className="form-group">
            <label htmlFor="setName">Full Name</label>
            <input
              id="setName"
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="setTitle">Role Title</label>
              <input
                id="setTitle"
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="setEmail">Email Address</label>
              <input
                id="setEmail"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ gap: '6px' }}>
            <Save size={16} />
            <span>Save Profile</span>
          </button>
        </form>

        {/* Notifications & Toggles */}
        <div className="settings-box">
          <h3 style={{ marginBottom: '18px' }}>Alert Preferences</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label className="checkbox-label-group">
              <input
                type="checkbox"
                checked={reminders}
                onChange={(e) => setReminders(e.target.checked)}
              />
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Enable Task reminders</span>
            </label>

            <label className="checkbox-label-group">
              <input
                type="checkbox"
                checked={alerts}
                onChange={(e) => setAlerts(e.target.checked)}
              />
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Enable Deadline alerts</span>
            </label>

            <label className="checkbox-label-group">
              <input
                type="checkbox"
                checked={summary}
                onChange={(e) => setSummary(e.target.checked)}
              />
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Receive Daily productivity summaries</span>
            </label>
          </div>
        </div>

        {/* System Theme config inside Settings */}
        <div className="settings-box">
          <h3 style={{ marginBottom: '14px' }}>Appearance</h3>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              type="button" 
              className={`priority-option low ${theme === 'light' ? 'active' : ''}`}
              style={{ padding: '12px' }}
              onClick={() => { if (theme !== 'light') toggleTheme(); }}
            >
              ☀️ Light Theme
            </button>
            <button 
              type="button" 
              className={`priority-option high ${theme === 'dark' ? 'active' : ''}`}
              style={{ padding: '12px' }}
              onClick={() => { if (theme !== 'dark') toggleTheme(); }}
            >
              🌙 Dark Theme
            </button>
          </div>
        </div>

        {/* Data administration (backup, wipe) */}
        <div className="settings-box" style={{ borderLeft: '4px solid var(--danger)' }}>
          <h3 style={{ marginBottom: '10px', color: 'var(--danger)' }}>Zone of Caution</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
            Back up your productivity logs locally, or perform a complete workspace wipe to restore default seeding.
          </p>

          <div className="settings-actions">
            <button 
              type="button" 
              className="btn-secondary" 
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={handleExportData}
            >
              <Download size={16} />
              <span>Export backup JSON</span>
            </button>

            <button 
              type="button" 
              className="btn-secondary" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                borderColor: 'var(--danger)', 
                color: 'var(--danger)',
                background: 'rgba(239, 68, 68, 0.02)'
              }}
              onClick={() => {
                if (window.confirm('Are you absolutely sure you want to reset all workspace data to defaults? This action is irreversible.')) {
                  resetWorkspaceData();
                }
              }}
            >
              <RotateCcw size={16} />
              <span>Reset all data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
