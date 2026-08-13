import React from 'react';
import { Award, Flame, Zap, Target, Timer } from 'lucide-react';

const Profile = ({ profile, achievements, tasks, projects }) => {
  // Compute metrics dynamically from current state arrays
  const totalCompleted = tasks.filter(t => t.status === 'completed').length;
  const totalProjects = projects.length;
  
  // Calculate relative productivity completion %
  const totalTasks = tasks.length;
  const productivityRate = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;

  // Icon binder helper
  const getAchievementIcon = (iconName) => {
    switch (iconName) {
      case 'Award': return <Award size={24} />;
      case 'Flame': return <Flame size={24} />;
      case 'Zap': return <Zap size={24} />;
      case 'Target': return <Target size={24} />;
      case 'Timer': return <Timer size={24} />;
      default: return <Award size={24} />;
    }
  };

  // XP level calculation percentage
  const xpPct = Math.min(100, Math.round((profile.xp / profile.nextLevelXp) * 100));

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title */}
      <div className="page-header-actions" style={{ marginBottom: '24px' }}>
        <div className="page-title">
          <h1>User Profile</h1>
          <p>View your productivity statistics, levels, streaks, and unlocked badges.</p>
        </div>
      </div>

      {/* Profile Card details */}
      <div className="profile-card">
        <div className="profile-header-top">
          <div className="profile-avatar-large">
            {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="profile-meta-top">
            <h2>{profile.name}</h2>
            <p>{profile.title} · {profile.email}</p>
          </div>
        </div>

        {/* Level & XP Gauge */}
        <div className="profile-xp-section">
          <div className="profile-xp-header">
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>XP Level</span>
              <span className="profile-level-badge">Level {profile.level}</span>
            </span>
            <span>{profile.xp} / {profile.nextLevelXp} XP</span>
          </div>
          <div className="goal-progress-bar-container" style={{ height: '12px' }}>
            <div className="goal-progress-bar-fill" style={{ width: `${xpPct}%` }} />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px', display: 'block' }}>
            Earn 50 XP per completed task and 100 XP per finished Focus Session to level up!
          </span>
        </div>

        {/* Quick Grid Statistics */}
        <div className="dashboard-grid" style={{ marginBottom: 0 }}>
          <div className="stat-card" style={{ background: 'var(--bg-tertiary)' }}>
            <div className="stat-content">
              <h3>Tasks Completed</h3>
              <p>{totalCompleted}</p>
            </div>
          </div>
          <div className="stat-card" style={{ background: 'var(--bg-tertiary)' }}>
            <div className="stat-content">
              <h3>Workspace Projects</h3>
              <p>{totalProjects}</p>
            </div>
          </div>
          <div className="stat-card" style={{ background: 'var(--bg-tertiary)' }}>
            <div className="stat-content">
              <h3>Avg Productivity</h3>
              <p>{productivityRate}%</p>
            </div>
          </div>
          <div className="stat-card" style={{ background: 'var(--bg-tertiary)' }}>
            <div className="stat-content">
              <h3>Productivity Streak</h3>
              <p>🔥 {profile.streak} Days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gamification Badges Section */}
      <div className="section-card">
        <div className="section-header">
          <h3>Workspace Achievements</h3>
          <span className="badge status-completed">Gamified Status</span>
        </div>

        <div className="badges-grid">
          {achievements.map((ach) => (
            <div key={ach.id} className={`badge-card ${ach.unlocked ? '' : 'locked'}`}>
              <div className="badge-card-icon">
                {getAchievementIcon(ach.icon)}
              </div>
              <h4>{ach.title}</h4>
              <p>{ach.description}</p>
              {ach.unlocked && ach.date && (
                <span style={{ fontSize: '0.65rem', color: 'var(--success)', fontWeight: 'bold', marginTop: '4px' }}>
                  Unlocked {new Date(ach.date).toLocaleDateString()}
                </span>
              )}
              {!ach.unlocked && (
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Locked
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
