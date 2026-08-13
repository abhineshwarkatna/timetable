import React, { useState } from 'react';
import { Plus, Trash2, Edit, CheckCircle, Target } from 'lucide-react';

const Goals = ({ 
  goals, 
  deleteGoal, 
  openAddGoalModal, 
  openEditGoalModal, 
  updateGoalProgress 
}) => {
  const [editingProgressId, setEditingProgressId] = useState(null);
  const [tempProgress, setTempProgress] = useState('');

  const handleStartEditingProgress = (goal) => {
    setEditingProgressId(goal.id);
    setTempProgress(String(goal.current));
  };

  const handleSaveProgress = (id, target) => {
    const newVal = Number(tempProgress);
    if (!isNaN(newVal) && newVal >= 0) {
      updateGoalProgress(id, Math.min(newVal, target));
    }
    setEditingProgressId(null);
  };

  const handleQuickIncrement = (goal) => {
    if (goal.current < goal.target) {
      updateGoalProgress(goal.id, goal.current + 1);
    }
  };

  const handleQuickDecrement = (goal) => {
    if (goal.current > 0) {
      updateGoalProgress(goal.id, goal.current - 1);
    }
  };

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Page Actions header */}
      <div className="page-header-actions">
        <div className="page-title">
          <h1>Productivity Goals</h1>
          <p>Establish key targets, record progress, and achieve major milestones.</p>
        </div>
        <button className="btn-primary" onClick={openAddGoalModal}>
          <Plus size={18} />
          <span>New Goal</span>
        </button>
      </div>

      {/* Goals Grid */}
      <div className="goals-grid">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
          const isCompleted = goal.current >= goal.target || goal.status === 'completed';
          
          return (
            <div key={goal.id} className="goal-card">
              <div className="goal-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Target size={18} style={{ color: 'var(--primary)' }} />
                  <h3 style={{ textDecoration: isCompleted ? 'line-through' : 'none', color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                    {goal.title}
                  </h3>
                </div>
                <div className="goal-card-actions">
                  <button 
                    className="action-icon-btn" 
                    onClick={() => openEditGoalModal(goal)}
                    title="Edit Goal"
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    className="action-icon-btn delete-btn" 
                    onClick={() => deleteGoal(goal.id)}
                    title="Delete Goal"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="goal-card-desc">{goal.description || 'No description provided.'}</p>

              {/* Progress bar */}
              <div className="goal-progress-widget">
                <div className="goal-progress-info">
                  <span>Current Progress</span>
                  <span style={{ fontWeight: 'bold' }}>{pct}% ({goal.current} / {goal.target} {goal.unit})</span>
                </div>
                <div className="goal-progress-bar-container">
                  <div className="goal-progress-bar-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>

              {/* Deadline & Interactive Updates */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginTop: '8px',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '12px',
                flexWrap: 'wrap',
                gap: '12px'
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Target: {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'No Deadline'}
                </span>

                {isCompleted ? (
                  <span style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px', 
                    color: 'var(--success)', 
                    fontWeight: 700, 
                    fontSize: '0.8rem' 
                  }}>
                    <CheckCircle size={16} />
                    Achieved!
                  </span>
                ) : (
                  <div className="goal-update-row">
                    {editingProgressId === goal.id ? (
                      <>
                        <input
                          type="number"
                          className="goal-update-input"
                          value={tempProgress}
                          onChange={(e) => setTempProgress(e.target.value)}
                          onBlur={() => handleSaveProgress(goal.id, goal.target)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveProgress(goal.id, goal.target);
                          }}
                          autoFocus
                        />
                        <button 
                          className="btn-primary" 
                          style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          onClick={() => handleSaveProgress(goal.id, goal.target)}
                        >
                          Save
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          className="action-icon-btn" 
                          onClick={() => handleQuickDecrement(goal)}
                          style={{ background: 'var(--bg-tertiary)' }}
                        >
                          -
                        </button>
                        <span 
                          onClick={() => handleStartEditingProgress(goal)}
                          style={{ 
                            fontSize: '0.85rem', 
                            fontWeight: '600', 
                            cursor: 'pointer',
                            padding: '2px 6px',
                            background: 'var(--bg-tertiary)',
                            borderRadius: '4px'
                          }}
                          title="Click to edit value"
                        >
                          {goal.current}
                        </span>
                        <button 
                          className="action-icon-btn" 
                          onClick={() => handleQuickIncrement(goal)}
                          style={{ background: 'var(--bg-tertiary)' }}
                        >
                          +
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;
