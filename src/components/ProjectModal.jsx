import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ProjectModal = ({ isOpen, onClose, onSave, projectToEdit }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [color, setColor] = useState('#6366f1');
  const [goal, setGoal] = useState('');

  const colorPresets = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Amber', value: '#f59e0b' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Purple', value: '#a855f7' }
  ];

  useEffect(() => {
    if (projectToEdit) {
      setName(projectToEdit.name.replace(/^[^\s]+\s+/, '') || ''); // strip icon emoji prefix for editing
      setDescription(projectToEdit.description || '');
      setDeadline(projectToEdit.deadline || '');
      setColor(projectToEdit.color || '#6366f1');
      setGoal(projectToEdit.goal || '');
    } else {
      setName('');
      setDescription('');
      setDeadline('');
      setColor('#6366f1');
      setGoal('');
    }
  }, [projectToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Auto prepend appropriate icon/emoji to name if not present
    let emoji = '📁';
    if (name.toLowerCase().includes('code') || name.toLowerCase().includes('java') || name.toLowerCase().includes('programming')) {
      emoji = '💻';
    } else if (name.toLowerCase().includes('health') || name.toLowerCase().includes('self') || name.toLowerCase().includes('workout')) {
      emoji = '🌿';
    } else if (name.toLowerCase().includes('deploy') || name.toLowerCase().includes('build') || name.toLowerCase().includes('release')) {
      emoji = '🚀';
    }

    onSave({
      id: projectToEdit?.id,
      name: `${emoji} ${name}`,
      description,
      deadline,
      color,
      goal
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{projectToEdit ? 'Edit Project' : 'Create Project'}</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="projectName">Project Name</label>
            <input
              id="projectName"
              type="text"
              className="form-control"
              placeholder="e.g. Deploython Portfolio"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="projectDesc">Description</label>
            <textarea
              id="projectDesc"
              className="form-control"
              placeholder="What is this project about..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="projectGoal">Project Goal</label>
            <input
              id="projectGoal"
              type="text"
              className="form-control"
              placeholder="e.g. Pass exam, submit file"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="projectDeadline">Deadline</label>
            <input
              id="projectDeadline"
              type="date"
              className="form-control"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Theme Color</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {colorPresets.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: preset.value,
                    border: color === preset.value ? '3px solid var(--text-primary)' : '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                  onClick={() => setColor(preset.value)}
                  title={preset.name}
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {projectToEdit ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;
