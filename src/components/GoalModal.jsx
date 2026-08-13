import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const GoalModal = ({ isOpen, onClose, onSave, goalToEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [target, setTarget] = useState(10);
  const [unit, setUnit] = useState('hours');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    if (goalToEdit) {
      setTitle(goalToEdit.title || '');
      setDescription(goalToEdit.description || '');
      setTarget(goalToEdit.target || 10);
      setUnit(goalToEdit.unit || 'hours');
      setDeadline(goalToEdit.deadline || '');
    } else {
      setTitle('');
      setDescription('');
      setTarget(10);
      setUnit('hours');
      setDeadline('');
    }
  }, [goalToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: goalToEdit?.id,
      title,
      description,
      target: Number(target),
      unit,
      deadline,
      current: goalToEdit?.current || 0,
      status: goalToEdit?.status || 'in-progress'
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{goalToEdit ? 'Edit Goal' : 'Create Goal'}</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="goalTitle">Goal Title</label>
            <input
              id="goalTitle"
              type="text"
              className="form-control"
              placeholder="e.g. Read 5 Books"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="goalDesc">Description</label>
            <textarea
              id="goalDesc"
              className="form-control"
              placeholder="e.g. Read non-fiction books for self-development..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="goalTarget">Target Quantity</label>
              <input
                id="goalTarget"
                type="number"
                min={1}
                className="form-control"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="goalUnit">Unit of Measure</label>
              <input
                id="goalUnit"
                type="text"
                className="form-control"
                placeholder="e.g. hours, tasks, pages"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="goalDeadline">Deadline</label>
            <input
              id="goalDeadline"
              type="date"
              className="form-control"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {goalToEdit ? 'Save Changes' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GoalModal;
