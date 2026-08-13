import React from 'react';
import { 
  CheckSquare, 
  Clock, 
  Flame, 
  TrendingUp, 
  AlertCircle,
  Plus
} from 'lucide-react';

const Dashboard = ({ 
  tasks, 
  projects, 
  goals, 
  toggleTaskCompletion, 
  setCurrentPage, 
  openAddTaskModal 
}) => {
  // Stat calculations
  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter(t => t.status === 'completed').length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;
  const productivityPercentage = totalTasksCount > 0 
    ? Math.round((completedTasksCount / totalTasksCount) * 100) 
    : 0;

  // Today's Date String
  const todayStr = new Date().toISOString().split('T')[0];

  // Get Today's tasks (due today, or incomplete due in the past)
  const todayTasks = tasks.filter(task => {
    if (task.status === 'completed') {
      return task.dueDate === todayStr;
    }
    return task.dueDate <= todayStr || !task.dueDate;
  }).slice(0, 5); // Limit to 5

  // Get upcoming deadlines: tasks not completed, sorted by due date, that are in the future
  const upcomingDeadlines = tasks
    .filter(t => t.status !== 'completed' && t.dueDate && t.dueDate >= todayStr)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);

  // Helper for rendering project label
  const getProjectName = (projId) => {
    const p = projects.find(proj => proj.id === projId);
    return p ? p.name : '';
  };

  const getDeadlineLabel = (dueDate) => {
    if (dueDate === todayStr) return 'Today';
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    if (dueDate === tomorrowStr) return 'Tomorrow';
    
    // Format date
    const d = new Date(dueDate);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Top dashboard action row */}
      <div className="page-header-actions">
        <div className="page-title">
          <h1>Productivity Workspace</h1>
          <p>Real-time analytics and organization at your fingertips.</p>
        </div>
        <button className="btn-primary" onClick={openAddTaskModal}>
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>

      {/* Grid statistics */}
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-content">
            <h3>Total Tasks</h3>
            <p>{totalTasksCount}</p>
          </div>
          <div className="stat-icon purple">
            <CheckSquare size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Completed</h3>
            <p>{completedTasksCount}</p>
          </div>
          <div className="stat-icon green">
            <CheckSquare size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Pending</h3>
            <p>{pendingTasksCount}</p>
          </div>
          <div className="stat-icon orange">
            <Clock size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Productivity</h3>
            <p>{productivityPercentage}%</p>
          </div>
          <div className="stat-icon blue">
            <TrendingUp size={24} />
          </div>
        </div>
      </div>

      {/* Two columns: Main List & Sidebar widget cards */}
      <div className="dashboard-sections">
        {/* Left Side: Today's Tasks */}
        <div className="section-card">
          <div className="section-header">
            <h3>Today's Focus</h3>
            <button className="view-all-btn" onClick={() => setCurrentPage('tasks')}>
              View All Tasks
            </button>
          </div>

          <div className="tasks-today-list">
            {todayTasks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--text-muted)' }}>
                No tasks scheduled for today. Kickback or add a new task!
              </div>
            ) : (
              todayTasks.map((task) => (
                <div key={task.id} className="today-task-item">
                  <div className="today-task-left">
                    <div 
                      className={`task-checkbox-custom ${task.status === 'completed' ? 'checked' : ''}`}
                      onClick={() => toggleTaskCompletion(task.id)}
                    >
                      {task.status === 'completed' && <span>✓</span>}
                    </div>
                    <div>
                      <span className={`today-task-title ${task.status === 'completed' ? 'completed' : ''}`}>
                        {task.title}
                      </span>
                      {task.project && (
                        <div style={{ fontSize: '0.7rem', color: 'var(--primary)', marginTop: '2px', fontWeight: 600 }}>
                          {getProjectName(task.project)}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="today-task-meta">
                    <span className={`badge priority-${task.priority}`}>
                      {task.priority}
                    </span>
                    {task.dueTime && (
                      <span className="today-task-time">
                        <Clock size={12} />
                        {task.dueTime}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Goals & Upcoming Deadlines */}
        <div className="dashboard-side-col">
          {/* Goals widget */}
          <div className="section-card">
            <div className="section-header">
              <h3>Goals Progress</h3>
              <button className="view-all-btn" onClick={() => setCurrentPage('goals')}>
                Manage
              </button>
            </div>

            <div className="goals-summary-list">
              {goals.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No goals defined.</div>
              ) : (
                goals.slice(0, 3).map((goal) => {
                  const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
                  return (
                    <div key={goal.id} className="goal-progress-widget">
                      <div className="goal-progress-info">
                        <span>{goal.title}</span>
                        <span>{goal.current}/{goal.target} {goal.unit}</span>
                      </div>
                      <div className="goal-progress-bar-container">
                        <div className="goal-progress-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Upcoming deadlines widget */}
          <div className="section-card">
            <div className="section-header">
              <h3>Upcoming Deadlines</h3>
              <button className="view-all-btn" onClick={() => setCurrentPage('calendar')}>
                Calendar
              </button>
            </div>

            <div className="deadlines-list">
              {upcomingDeadlines.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', padding: '10px 0' }}>
                  No upcoming deadlines. You are all caught up!
                </div>
              ) : (
                upcomingDeadlines.map((task) => (
                  <div key={task.id} className="deadline-item">
                    <div className="deadline-info">
                      <h4>{task.title}</h4>
                      <span>{getProjectName(task.project) || 'Task'}</span>
                    </div>
                    <span className="deadline-time">
                      {getDeadlineLabel(task.dueDate)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
