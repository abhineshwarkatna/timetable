import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Calendar as CalendarIcon, 
  Clock, 
  Folder, 
  Search 
} from 'lucide-react';

const Tasks = ({ 
  tasks, 
  projects, 
  toggleTaskCompletion, 
  deleteTask, 
  openAddTaskModal, 
  openEditTaskModal,
  updateTaskPriority,
  updateTaskStatus,
  globalSearchQuery
}) => {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [sortOption, setSortOption] = useState('dueDate');

  const getProjectName = (projId) => {
    const p = projects.find(proj => proj.id === projId);
    return p ? p.name : 'No Project';
  };

  // Filter tasks based on Search, Status, Priority, Project
  const filteredTasks = tasks.filter(task => {
    const activeSearch = globalSearchQuery || localSearch;
    const matchesSearch = task.title.toLowerCase().includes(activeSearch.toLowerCase()) || 
                          (task.description && task.description.toLowerCase().includes(activeSearch.toLowerCase())) ||
                          (task.project && getProjectName(task.project).toLowerCase().includes(activeSearch.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const matchesProject = projectFilter === 'all' || task.project === projectFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesProject;
  });

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortOption === 'newest') {
      return b.createdDate.localeCompare(a.createdDate);
    }
    if (sortOption === 'oldest') {
      return a.createdDate.localeCompare(b.createdDate);
    }
    if (sortOption === 'alphabetical') {
      return a.title.localeCompare(b.title);
    }
    if (sortOption === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    }
    if (sortOption === 'priority') {
      const priorityWeights = { high: 3, medium: 2, low: 1 };
      return (priorityWeights[b.priority] || 0) - (priorityWeights[a.priority] || 0);
    }
    return 0;
  });

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title block */}
      <div className="page-header-actions">
        <div className="page-title">
          <h1>Tasks List</h1>
          <p>Organize, search, and manage your day-to-day productivity items.</p>
        </div>
        <button className="btn-primary" onClick={openAddTaskModal}>
          <Plus size={18} />
          <span>Add Task</span>
        </button>
      </div>

      {/* Interactive Filters Bar */}
      <div className="tasks-filters-bar">
        <div className="filters-left">
          {/* Local Search (Alternative if header isn't used) */}
          <div className="search-box" style={{ width: '200px', display: 'block' }}>
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Filter list..." 
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              style={{ padding: '6px 12px 6px 36px', height: '36px' }}
            />
          </div>

          <select 
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select 
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>

          <select 
            className="filter-select"
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
          >
            <option value="all">All Projects</option>
            {projects.map((proj) => (
              <option key={proj.id} value={proj.id}>
                {proj.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select 
            className="filter-select"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            style={{ fontWeight: '600' }}
          >
            <option value="dueDate">Due Date ↑</option>
            <option value="priority">Priority ↓</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alphabetical">Alphabetical A-Z</option>
          </select>
        </div>
      </div>

      {/* Task Rows List */}
      <div className="tasks-grid-list">
        {sortedTasks.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '48px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-muted)'
          }}>
            No tasks found matching your filters.
          </div>
        ) : (
          sortedTasks.map((task) => (
            <div key={task.id} className="task-card-item">
              <div className="task-card-left">
                {/* Complete checkbox */}
                <div 
                  className={`task-checkbox-custom ${task.status === 'completed' ? 'checked' : ''}`}
                  onClick={() => toggleTaskCompletion(task.id)}
                >
                  {task.status === 'completed' && <span>✓</span>}
                </div>

                <div className="task-card-details">
                  <div className={`task-card-title ${task.status === 'completed' ? 'completed' : ''}`}>
                    {task.title}
                  </div>
                  {task.description && (
                    <div className="task-card-desc">{task.description}</div>
                  )}

                  <div className="task-card-info-row">
                    {task.project && (
                      <span className="task-card-info-item" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                        <Folder size={12} />
                        {getProjectName(task.project)}
                      </span>
                    )}
                    {task.dueDate && (
                      <span className="task-card-info-item">
                        <CalendarIcon size={12} />
                        {task.dueDate}
                      </span>
                    )}
                    {task.dueTime && (
                      <span className="task-card-info-item">
                        <Clock size={12} />
                        {task.dueTime}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Inline Quick Changers + Actions */}
              <div className="task-card-right">
                <div style={{ display: 'flex', gap: '8px' }}>
                  {/* Status Inline */}
                  <select
                    className="filter-select"
                    style={{ fontSize: '0.75rem', padding: '4px 8px', height: '28px' }}
                    value={task.status}
                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>

                  {/* Priority Inline */}
                  <select
                    className="filter-select"
                    style={{ fontSize: '0.75rem', padding: '4px 8px', height: '28px' }}
                    value={task.priority}
                    onChange={(e) => updateTaskPriority(task.id, e.target.value)}
                  >
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                  </select>
                </div>

                <div className="task-card-actions">
                  <button 
                    className="action-icon-btn" 
                    onClick={() => openEditTaskModal(task)}
                    title="Edit Task"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    className="action-icon-btn delete-btn" 
                    onClick={() => deleteTask(task.id)}
                    title="Delete Task"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tasks;
