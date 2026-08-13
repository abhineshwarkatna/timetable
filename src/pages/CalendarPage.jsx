import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Folder, Info } from 'lucide-react';

const CalendarPage = ({ tasks, projects, openAddTaskModal }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarProjectFilter, setCalendarProjectFilter] = useState('all');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Get name of the month
  const monthName = currentDate.toLocaleString('en-US', { month: 'long' });

  // Logic to build days grid:
  // First day of current month:
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 is Sun, 1 is Mon, etc.
  // We want Monday as index 0 for standard EU calendars, or Sunday as 0. 
  // Let's standardise Sunday as 0.
  
  // Total days in current month:
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Total days in previous month:
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const dayCells = [];

  // Previous month trailing days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const prevDay = daysInPrevMonth - i;
    const cellDateStr = `${year}-${String(month).padStart(2, '0')}-${String(prevDay).padStart(2, '0')}`;
    dayCells.push({
      dayNum: prevDay,
      isCurrentMonth: false,
      dateString: cellDateStr
    });
  }

  // Current month days
  const todayStr = new Date().toISOString().split('T')[0];
  for (let i = 1; i <= daysInMonth; i++) {
    const cellDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    dayCells.push({
      dayNum: i,
      isCurrentMonth: true,
      dateString: cellDateStr,
      isToday: cellDateStr === todayStr
    });
  }

  // Next month leading days (to fill up grid rows: total grids should be multiples of 7, e.g. 35 or 42)
  const remainingGrids = dayCells.length % 7;
  if (remainingGrids > 0) {
    const fillCount = 7 - remainingGrids;
    for (let i = 1; i <= fillCount; i++) {
      const cellDateStr = `${year}-${String(month + 2).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      dayCells.push({
        dayNum: i,
        isCurrentMonth: false,
        dateString: cellDateStr
      });
    }
  }

  // Helper to get tasks due on dateString
  const getTasksForDate = (dateString) => {
    return tasks.filter(task => {
      const matchesDate = task.dueDate === dateString;
      const matchesProject = calendarProjectFilter === 'all' || task.project === calendarProjectFilter;
      return matchesDate && matchesProject;
    });
  };

  const handleDayClick = (dateString) => {
    // Open add task modal pre-filled with this date!
    const d = new Date(dateString);
    if (!isNaN(d.getTime())) {
      openAddTaskModal({ dueDate: dateString });
    }
  };

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title section */}
      <div className="page-header-actions" style={{ marginBottom: '20px' }}>
        <div className="page-title">
          <h1>Calendar View</h1>
          <p>Schedule assignments, watch deadlines, and view upcoming workload schedules.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <select 
            className="filter-select"
            value={calendarProjectFilter}
            onChange={(e) => setCalendarProjectFilter(e.target.value)}
          >
            <option value="all">All Projects</option>
            {projects.map((proj) => (
              <option key={proj.id} value={proj.id}>
                {proj.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid Calendar Card */}
      <div className="calendar-view">
        <div className="calendar-nav">
          <h2>{monthName} {year}</h2>
          <div className="calendar-nav-buttons">
            <button className="theme-toggle-btn" onClick={handlePrevMonth} style={{ padding: '6px' }}>
              <ChevronLeft size={18} />
            </button>
            <button className="theme-toggle-btn" onClick={handlePrevMonth} style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setCurrentDate(new Date())}>
              Today
            </button>
            <button className="theme-toggle-btn" onClick={handleNextMonth} style={{ padding: '6px' }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="calendar-grid">
          {/* Weekday headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="calendar-grid-header-day">{day}</div>
          ))}

          {/* Day blocks */}
          {dayCells.map((cell, idx) => {
            const dateTasks = getTasksForDate(cell.dateString);
            return (
              <div 
                key={idx} 
                className={`calendar-day-cell ${cell.isCurrentMonth ? '' : 'other-month'} ${cell.isToday ? 'today' : ''}`}
                onClick={() => handleDayClick(cell.dateString)}
              >
                <span className="calendar-day-num">{cell.dayNum}</span>
                <div className="calendar-day-tasks">
                  {dateTasks.slice(0, 3).map(task => (
                    <div 
                      key={task.id} 
                      className={`calendar-task-tag ${task.priority}`}
                      title={`${task.title} (${task.status})`}
                    >
                      {task.title}
                    </div>
                  ))}
                  {dateTasks.length > 3 && (
                    <div style={{ fontSize: '0.55rem', fontWeight: 'bold', color: 'var(--text-secondary)', paddingLeft: '4px' }}>
                      + {dateTasks.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
