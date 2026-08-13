import React, { useState } from 'react';
import { Clock, Folder, Calendar } from 'lucide-react';

const Kanban = ({ 
  tasks, 
  projects, 
  updateTaskStatus 
}) => {
  const [draggingTaskId, setDraggingTaskId] = useState(null);

  const getProjectName = (projId) => {
    const p = projects.find(proj => proj.id === projId);
    return p ? p.name : '';
  };

  const getProjectColor = (projId) => {
    const p = projects.find(proj => proj.id === projId);
    return p ? p.color : 'var(--primary)';
  };

  // Filter tasks into columns
  const columns = [
    { id: 'todo', title: 'To Do', colorClass: 'status-todo' },
    { id: 'in-progress', title: 'In Progress', colorClass: 'status-inprogress' },
    { id: 'completed', title: 'Completed', colorClass: 'status-completed' }
  ];

  const handleDragStart = (e, id) => {
    setDraggingTaskId(id);
    e.dataTransfer.setData('text/plain', id);
    // Visual indicator
    setTimeout(() => {
      const el = document.getElementById(`kanban-card-${id}`);
      if (el) el.classList.add('dragging');
    }, 0);
  };

  const handleDragEnd = (e, id) => {
    setDraggingTaskId(null);
    const el = document.getElementById(`kanban-card-${id}`);
    if (el) el.classList.remove('dragging');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggingTaskId;
    if (id) {
      updateTaskStatus(id, status);
    }
  };

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title Header */}
      <div className="page-header-actions" style={{ marginBottom: '20px' }}>
        <div className="page-title">
          <h1>Kanban Board</h1>
          <p>Drag and drop tasks between workflow columns to update statuses instantly.</p>
        </div>
      </div>

      {/* Columns Grid */}
      <div className="kanban-board">
        {columns.map((col) => {
          const colTasks = tasks.filter(t => t.status === col.id);
          
          return (
            <div 
              key={col.id} 
              className="kanban-column"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              <div className="kanban-col-header">
                <span className="kanban-col-title">
                  <span className={`badge ${col.colorClass}`} style={{ width: '12px', height: '12px', borderRadius: '50%', display: 'inline-block', padding: 0, marginRight: '6px' }} />
                  {col.title}
                </span>
                <span className="kanban-count-badge">{colTasks.length}</span>
              </div>

              <div className="kanban-column-body">
                {colTasks.length === 0 ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 1,
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                    border: '2px dashed var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    minHeight: '120px',
                    padding: '20px',
                    textAlign: 'center'
                  }}>
                    Drop tasks here
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      id={`kanban-card-${task.id}`}
                      className="kanban-card"
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      onDragEnd={(e) => handleDragEnd(e, task.id)}
                    >
                      {task.project && (
                        <div 
                          className="kanban-card-project"
                          style={{ color: getProjectColor(task.project) }}
                        >
                          {getProjectName(task.project)}
                        </div>
                      )}
                      
                      <div className="kanban-card-title">{task.title}</div>
                      
                      <div className="kanban-card-meta">
                        <span className={`badge priority-${task.priority}`} style={{ fontSize: '0.6rem', padding: '2px 6px' }}>
                          {task.priority}
                        </span>

                        {task.dueDate && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.65rem' }}>
                            <Calendar size={10} />
                            <span>{task.dueDate}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Kanban;
