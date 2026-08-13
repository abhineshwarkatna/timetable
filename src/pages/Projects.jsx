import React, { useState } from 'react';
import { Plus, Edit, Trash2, Calendar, Target, Clock, FolderGit2 } from 'lucide-react';

const Projects = ({ 
  projects, 
  tasks, 
  deleteProject, 
  openAddProjectModal, 
  openEditProjectModal 
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Helper: calculate task stats for a project
  const getProjectStats = (projId) => {
    const projTasks = tasks.filter(t => t.project === projId);
    const total = projTasks.length;
    const completed = projTasks.filter(t => t.status === 'completed').length;
    const pending = total - completed;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, progress };
  };

  // Helper: calculate remaining days
  const getRemainingDaysLabel = (deadlineDate) => {
    if (!deadlineDate) return 'No deadline';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dl = new Date(deadlineDate);
    dl.setHours(0, 0, 0, 0);
    
    const diffTime = dl.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} days`;
    if (diffDays === 0) return 'Deadline today';
    if (diffDays === 1) return '1 day remaining';
    return `${diffDays} days remaining`;
  };

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const selectedProjTasks = selectedProjectId ? tasks.filter(t => t.project === selectedProjectId) : [];

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Page Actions header */}
      <div className="page-header-actions">
        <div className="page-title">
          <h1>Projects Hub</h1>
          <p>Group tasks together, monitor progression, and follow deadlines.</p>
        </div>
        <button className="btn-primary" onClick={openAddProjectModal}>
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>

      {/* Main Grid View */}
      <div className="projects-grid">
        {projects.map((proj) => {
          const stats = getProjectStats(proj.id);
          const daysLabel = getRemainingDaysLabel(proj.deadline);
          
          return (
            <div 
              key={proj.id} 
              className={`project-card ${selectedProjectId === proj.id ? 'active' : ''}`}
              style={{ '--p-color': proj.color }}
              onClick={() => setSelectedProjectId(selectedProjectId === proj.id ? null : proj.id)}
            >
              <div className="project-card-header">
                <h3>{proj.name}</h3>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button 
                    className="action-icon-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditProjectModal(proj);
                    }}
                    title="Edit Project"
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    className="action-icon-btn delete-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteProject(proj.id);
                    }}
                    title="Delete Project"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="project-card-desc">{proj.description}</p>

              {/* Target Goal if set */}
              {proj.goal && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <Target size={14} style={{ color: proj.color }} />
                  <span style={{ fontStyle: 'italic' }}>"{proj.goal}"</span>
                </div>
              )}

              {/* Dynamic progress bar */}
              <div className="goal-progress-widget" style={{ marginTop: '5px' }}>
                <div className="goal-progress-info" style={{ fontSize: '0.75rem' }}>
                  <span>Progression</span>
                  <span style={{ fontWeight: 'bold' }}>{stats.progress}%</span>
                </div>
                <div className="goal-progress-bar-container" style={{ height: '6px' }}>
                  <div 
                    className="goal-progress-bar-fill" 
                    style={{ width: `${stats.progress}%`, backgroundColor: proj.color, backgroundImage: 'none' }} 
                  />
                </div>
              </div>

              {/* Status details */}
              <div className="project-card-stats">
                <div className="project-card-stat-box">
                  <span className="project-card-stat-val">{stats.total}</span>
                  <span>Total Tasks</span>
                </div>
                <div className="project-card-stat-box">
                  <span className="project-card-stat-val" style={{ color: 'var(--success)' }}>{stats.completed}</span>
                  <span>Completed</span>
                </div>
              </div>

              {/* Timeline details */}
              <div className="project-card-header" style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                <div className="project-card-deadline">
                  <Calendar size={12} />
                  <span>{proj.deadline || 'No Date'}</span>
                </div>
                <div className="project-card-deadline" style={{ color: daysLabel.includes('Overdue') ? 'var(--danger)' : 'var(--text-muted)' }}>
                  <Clock size={12} />
                  <span>{daysLabel}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded detail section for selected project */}
      {selectedProject && (
        <div 
          className="section-card" 
          style={{ marginTop: '32px', borderLeft: `6px solid ${selectedProject.color}`, animation: 'fadeIn 0.3s ease' }}
        >
          <div className="section-header">
            <h3>Tasks inside: {selectedProject.name}</h3>
            <span className="badge" style={{ backgroundColor: selectedProject.color, color: 'white' }}>
              {selectedProjTasks.length} tasks
            </span>
          </div>

          {selectedProjTasks.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
              No tasks have been linked to this project. Set one up in the Tasks page!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selectedProjTasks.map(t => (
                <div 
                  key={t.id} 
                  style={{
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '10px 14px', 
                    background: 'var(--bg-tertiary)', 
                    borderRadius: 'var(--radius-sm)'
                  }}
                >
                  <span style={{ 
                    fontSize: '0.85rem', 
                    fontWeight: 500, 
                    textDecoration: t.status === 'completed' ? 'line-through' : 'none',
                    color: t.status === 'completed' ? 'var(--text-muted)' : 'var(--text-primary)'
                  }}>
                    {t.title}
                  </span>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className={`badge status-${t.status.replace('-', '')}`} style={{ fontSize: '0.65rem' }}>
                      {t.status}
                    </span>
                    <span className={`badge priority-${t.priority}`} style={{ fontSize: '0.65rem' }}>
                      {t.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Projects;
