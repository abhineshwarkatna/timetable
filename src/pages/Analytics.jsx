import React from 'react';
import { BarChart3, TrendingUp, CheckSquare, Award } from 'lucide-react';

const Analytics = ({ tasks, projects, profile }) => {
  // Compute real metrics
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
  const todoCount = tasks.filter(t => t.status === 'todo').length;

  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  // Pomodoro sessions completed today * 25 minutes / 60
  const savedSessions = localStorage.getItem('pomodoro_sessions_today');
  const pomodoroMinutes = (savedSessions ? Number(savedSessions) : 4) * 25;
  const focusHours = (pomodoroMinutes / 60).toFixed(1);

  // Mock weekly productivity percentages (Mon-Sun)
  const weeklyData = [
    { day: 'Mon', value: 60 },
    { day: 'Tue', value: 72 },
    { day: 'Wed', value: 68 },
    { day: 'Thu', value: 85 },
    { day: 'Fri', value: 82 },
    { day: 'Sat', value: 50 },
    { day: 'Sun', value: 75 }
  ];

  // Pie/Donut Chart data calculations
  const todoPct = totalCount > 0 ? Math.round((todoCount / totalCount) * 100) : 0;
  const progressPct = totalCount > 0 ? Math.round((inProgressCount / totalCount) * 100) : 0;
  const completedPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // SVG circular chart math
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  
  // Circumference offsets
  const completedStroke = (completedPct / 100) * circumference;
  const progressStroke = (progressPct / 100) * circumference;
  const todoStroke = (todoPct / 100) * circumference;

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title */}
      <div className="page-header-actions" style={{ marginBottom: '24px' }}>
        <div className="page-title">
          <h1>Productivity Analytics</h1>
          <p>Gain insights on your completion rates, weekly performance, and task statuses.</p>
        </div>
      </div>

      {/* Numerical overview metrics cards */}
      <div className="dashboard-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-content">
            <h3>Completed Tasks</h3>
            <p>{completedCount}</p>
          </div>
          <div className="stat-icon purple">
            <CheckSquare size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Completion Rate</h3>
            <p>{completionRate}%</p>
          </div>
          <div className="stat-icon green">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Focus Hours</h3>
            <p>{focusHours}h</p>
          </div>
          <div className="stat-icon orange">
            <BarChart3 size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Current Streak</h3>
            <p>{profile.streak} Days</p>
          </div>
          <div className="stat-icon blue">
            <Award size={24} />
          </div>
        </div>
      </div>

      {/* Charts section */}
      <div className="analytics-grid">
        {/* Weekly Productivity Bar Chart */}
        <div className="chart-card">
          <h3>Weekly Performance Overview</h3>
          
          <div className="weekly-bar-chart">
            {weeklyData.map((data, idx) => (
              <div key={idx} className="chart-bar-col">
                <div style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{data.value}%</div>
                <div className="chart-bar-visual-wrap">
                  <div className="chart-bar-fill" style={{ height: `${data.value}%` }} />
                </div>
                <div className="chart-bar-day">{data.day}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '16px', textAlign: 'center' }}>
            Daily relative completion density tracked over the active work week.
          </p>
        </div>

        {/* Status breakdown Donut/Pie Chart */}
        <div className="chart-card">
          <h3>Task Status Distribution</h3>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '220px', position: 'relative' }}>
            {totalCount === 0 ? (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Create tasks to populate status metrics</span>
            ) : (
              <>
                {/* SVG Donut */}
                <svg width="160" height="160" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                  {/* Background Track */}
                  <circle cx="60" cy="60" r={radius} fill="transparent" stroke="var(--bg-tertiary)" strokeWidth="12" />
                  
                  {/* Completed Segment */}
                  <circle 
                    cx="60" 
                    cy="60" 
                    r={radius} 
                    fill="transparent" 
                    stroke="var(--success)" 
                    strokeWidth="12" 
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - completedStroke}
                  />

                  {/* In Progress Segment */}
                  <circle 
                    cx="60" 
                    cy="60" 
                    r={radius} 
                    fill="transparent" 
                    stroke="var(--info)" 
                    strokeWidth="12" 
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (completedStroke + progressStroke)}
                    style={{ transformOrigin: 'center' }}
                  />

                  {/* To Do Segment */}
                  <circle 
                    cx="60" 
                    cy="60" 
                    r={radius} 
                    fill="transparent" 
                    stroke="var(--primary)" 
                    strokeWidth="12" 
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (completedStroke + progressStroke + todoStroke)}
                    style={{ transformOrigin: 'center' }}
                  />
                </svg>

                {/* Donut Center text */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                  <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{totalCount}</span>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Tasks</div>
                </div>
              </>
            )}
          </div>

          <div className="chart-legend">
            <div className="legend-item">
              <div className="legend-label-wrap">
                <div className="legend-color-dot" style={{ backgroundColor: 'var(--success)' }} />
                <span>Completed</span>
              </div>
              <span style={{ fontWeight: 'bold' }}>{completedCount} ({completedPct}%)</span>
            </div>

            <div className="legend-item">
              <div className="legend-label-wrap">
                <div className="legend-color-dot" style={{ backgroundColor: 'var(--info)' }} />
                <span>In Progress</span>
              </div>
              <span style={{ fontWeight: 'bold' }}>{inProgressCount} ({progressPct}%)</span>
            </div>

            <div className="legend-item">
              <div className="legend-label-wrap">
                <div className="legend-color-dot" style={{ backgroundColor: 'var(--primary)' }} />
                <span>To Do</span>
              </div>
              <span style={{ fontWeight: 'bold' }}>{todoCount} ({todoPct}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sparkline trend view (Line graph) */}
      <div className="section-card">
        <div className="section-header">
          <h3>Daily Productivity Trends</h3>
          <span className="badge priority-high">Sparkline View</span>
        </div>
        
        <div style={{ height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* SVG Line path for Mon -> Fri trend (values: Mon=50, Tue=75, Wed=60, Thu=90, Fri=80) */}
          <svg width="100%" height="90" viewBox="0 0 500 90" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
            {/* Grid Lines */}
            <line x1="0" y1="15" x2="500" y2="15" stroke="var(--border-color)" strokeDasharray="5,5" />
            <line x1="0" y1="45" x2="500" y2="45" stroke="var(--border-color)" strokeDasharray="5,5" />
            <line x1="0" y1="75" x2="500" y2="75" stroke="var(--border-color)" strokeDasharray="5,5" />

            {/* Solid Trend Path */}
            <path
              d="M 50 60 L 150 40 L 250 50 L 350 20 L 450 30"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Markers */}
            <circle cx="50" cy="60" r="5" fill="var(--bg-secondary)" stroke="var(--primary)" strokeWidth="3" />
            <circle cx="150" cy="40" r="5" fill="var(--bg-secondary)" stroke="var(--primary)" strokeWidth="3" />
            <circle cx="250" cy="50" r="5" fill="var(--bg-secondary)" stroke="var(--primary)" strokeWidth="3" />
            <circle cx="350" cy="20" r="5" fill="var(--bg-secondary)" stroke="var(--primary)" strokeWidth="3" />
            <circle cx="450" cy="30" r="5" fill="var(--bg-secondary)" stroke="var(--primary)" strokeWidth="3" />
          </svg>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 40px', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          <span>Monday</span>
          <span>Tuesday</span>
          <span>Wednesday</span>
          <span>Thursday</span>
          <span>Friday</span>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
