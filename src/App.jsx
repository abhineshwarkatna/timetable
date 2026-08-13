import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Modals
import TaskModal from './components/TaskModal';
import ProjectModal from './components/ProjectModal';
import GoalModal from './components/GoalModal';

// Pages
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Projects from './pages/Projects';
import Goals from './pages/Goals';
import Kanban from './pages/Kanban';
import CalendarPage from './pages/CalendarPage';
import Pomodoro from './pages/Pomodoro';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Data Seeds & Local Storage
import { 
  initialTasks, 
  initialProjects, 
  initialGoals, 
  initialProfile, 
  initialAchievements,
  initialNotifications 
} from './data/initialData';
import { loadState, saveState } from './utils/localStorage';

function App() {
  // Theme state
  const [theme, setTheme] = useState(() => loadState('focusflow_theme', 'light'));

  // Main entity states
  const [tasks, setTasks] = useState(() => loadState('focusflow_tasks', initialTasks));
  const [projects, setProjects] = useState(() => loadState('focusflow_projects', initialProjects));
  const [goals, setGoals] = useState(() => loadState('focusflow_goals', initialGoals));
  const [profile, setProfile] = useState(() => loadState('focusflow_profile', initialProfile));
  const [achievements, setAchievements] = useState(() => loadState('focusflow_achievements', initialAchievements));
  const [notifications, setNotifications] = useState(() => loadState('focusflow_notifications', initialNotifications));

  // Interface flow states
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Modal Open states
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [goalModalOpen, setGoalModalOpen] = useState(false);

  // Entities being edited
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [projectToEdit, setProjectToEdit] = useState(null);
  const [goalToEdit, setGoalToEdit] = useState(null);

  // Apply Theme attribute dynamically
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveState('focusflow_theme', theme);
  }, [theme]);

  // Persist Entities changes
  useEffect(() => {
    saveState('focusflow_tasks', tasks);
  }, [tasks]);

  useEffect(() => {
    saveState('focusflow_projects', projects);
  }, [projects]);

  useEffect(() => {
    saveState('focusflow_goals', goals);
  }, [goals]);

  useEffect(() => {
    saveState('focusflow_profile', profile);
  }, [profile]);

  useEffect(() => {
    saveState('focusflow_achievements', achievements);
  }, [achievements]);

  useEffect(() => {
    saveState('focusflow_notifications', notifications);
  }, [notifications]);

  // Toast trigger utility
  const triggerToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Notification addition utility
  const addNotification = (text, type = 'info') => {
    const newNotif = {
      id: `n-${Date.now()}`,
      text,
      type,
      read: false,
      date: new Date().toLocaleDateString()
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 14)]); // limit 15
  };

  // Toggle Theme helper
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Reset workspace helper
  const resetWorkspaceData = () => {
    localStorage.clear();
    setTasks(initialTasks);
    setProjects(initialProjects);
    setGoals(initialGoals);
    setProfile(initialProfile);
    setAchievements(initialAchievements);
    setNotifications(initialNotifications);
    setTheme('light');
    setCurrentPage('dashboard');
    triggerToast('🗑 Workspace restored to default seeds!', 'warning');
    addNotification('⚡ Workspace re-initialized to initial seeds.', 'info');
  };

  // Gamification: XP reward & Level-up check
  const updateXpAndStreak = (amount) => {
    setProfile((prev) => {
      let nextXp = prev.xp + amount;
      let level = prev.level;
      let nextLevelXp = prev.nextLevelXp;
      let leveledUp = false;

      while (nextXp >= nextLevelXp) {
        nextXp -= nextLevelXp;
        level += 1;
        nextLevelXp = Math.round(nextLevelXp * 1.25);
        leveledUp = true;
      }

      if (leveledUp) {
        setTimeout(() => {
          triggerToast(`🏆 LEVEL UP! Reached Level ${level}!`, 'success');
          addNotification(`🎉 Congratulations! You reached Level ${level}!`, 'success');
        }, 100);
      }

      return {
        ...prev,
        xp: nextXp,
        level,
        nextLevelXp
      };
    });
  };

  // Checks achievements completions
  const checkAchievements = (updatedTasks, updatedGoals) => {
    const completedTasks = updatedTasks.filter(t => t.status === 'completed');
    const totalCompletedCount = completedTasks.length;

    setAchievements((prev) => {
      return prev.map(ach => {
        if (ach.unlocked) return ach;

        let unlock = false;
        // First Task completed check
        if (ach.id === 'a1' && totalCompletedCount >= 1) {
          unlock = true;
        }
        // 10 Tasks completed check
        if (ach.id === 'a3' && totalCompletedCount >= 10) {
          unlock = true;
        }
        // Goal Crusher check
        if (ach.id === 'a4' && updatedGoals && updatedGoals.some(g => g.current >= g.target)) {
          unlock = true;
        }

        if (unlock) {
          setTimeout(() => {
            triggerToast(`🎖 Achievement Unlocked: ${ach.title}!`, 'success');
            addNotification(`🎖 New Badge: ${ach.title} has been unlocked!`, 'success');
          }, 200);

          return {
            ...ach,
            unlocked: true,
            date: new Date().toISOString().split('T')[0]
          };
        }
        return ach;
      });
    });
  };

  // Tasks Management Actions
  const saveTask = (taskData) => {
    let nextTasks;
    if (taskData.id) {
      // Edit mode
      nextTasks = tasks.map((t) => (t.id === taskData.id ? taskData : t));
      triggerToast('Task updated successfully!', 'success');
    } else {
      // Create mode
      const newTask = {
        ...taskData,
        id: `t-${Date.now()}`
      };
      nextTasks = [newTask, ...tasks];
      triggerToast('Task created successfully!', 'success');
    }
    setTasks(nextTasks);
    checkAchievements(nextTasks, goals);
  };

  const deleteTask = (id) => {
    const nextTasks = tasks.filter((t) => t.id !== id);
    setTasks(nextTasks);
    triggerToast('🗑 Task deleted', 'danger');
  };

  const updateTaskPriority = (id, priority) => {
    const nextTasks = tasks.map((t) => (t.id === id ? { ...t, priority } : t));
    setTasks(nextTasks);
    triggerToast('Task priority updated', 'info');
  };

  const updateTaskStatus = (id, status) => {
    const prevTask = tasks.find((t) => t.id === id);
    if (!prevTask) return;

    const wasCompleted = prevTask.status === 'completed';
    const isCompletedNow = status === 'completed';

    const nextTasks = tasks.map((t) => (t.id === id ? { ...t, status } : t));
    setTasks(nextTasks);

    if (!wasCompleted && isCompletedNow) {
      updateXpAndStreak(50);
      triggerToast('Task completed! +50 XP', 'success');
      addNotification(`✅ Completed task: "${prevTask.title}" (+50 XP)`, 'success');
    } else if (wasCompleted && !isCompletedNow) {
      // Remove XP if completion is toggled off
      setProfile((prev) => ({ ...prev, xp: Math.max(0, prev.xp - 50) }));
      triggerToast('Task marked incomplete', 'info');
    } else {
      triggerToast('Task status updated', 'info');
    }
    checkAchievements(nextTasks, goals);
  };

  const toggleTaskCompletion = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
      updateTaskStatus(id, nextStatus);
    }
  };

  // Projects Management Actions
  const saveProject = (projectData) => {
    if (projectData.id) {
      setProjects(projects.map((p) => (p.id === projectData.id ? projectData : p)));
      triggerToast('Project updated successfully!', 'success');
    } else {
      const newProject = {
        ...projectData,
        id: `p-${Date.now()}`
      };
      setProjects([...projects, newProject]);
      triggerToast('Project created successfully!', 'success');
      addNotification(`📁 New Project: "${projectData.name}" was initialized`, 'info');
    }
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
    // Disassociate tasks belonging to project
    setTasks(tasks.map((t) => (t.project === id ? { ...t, project: '' } : t)));
    triggerToast('🗑 Project deleted', 'danger');
  };

  // Goals Actions
  const saveGoal = (goalData) => {
    let nextGoals;
    if (goalData.id) {
      nextGoals = goals.map((g) => (g.id === goalData.id ? goalData : g));
      triggerToast('Goal updated successfully!', 'success');
    } else {
      const newGoal = {
        ...goalData,
        id: `g-${Date.now()}`
      };
      nextGoals = [...goals, newGoal];
      triggerToast('Goal created successfully!', 'success');
      addNotification(`🎯 New Goal: "${goalData.title}" was established`, 'info');
    }
    setGoals(nextGoals);
    checkAchievements(tasks, nextGoals);
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
    triggerToast('🗑 Goal deleted', 'danger');
  };

  const updateGoalProgress = (id, currentVal) => {
    const prevGoal = goals.find((g) => g.id === id);
    if (!prevGoal) return;

    const wasCompleted = prevGoal.current >= prevGoal.target;
    const isCompletedNow = currentVal >= prevGoal.target;

    const nextGoals = goals.map((g) => {
      if (g.id === id) {
        return {
          ...g,
          current: currentVal,
          status: isCompletedNow ? 'completed' : 'in-progress'
        };
      }
      return g;
    });

    setGoals(nextGoals);

    if (!wasCompleted && isCompletedNow) {
      updateXpAndStreak(150); // major completion reward!
      triggerToast('🎯 Goal Crushed! +150 XP', 'success');
      addNotification(`🏆 Crushed Goal: "${prevGoal.title}" (+150 XP)`, 'success');
    }

    checkAchievements(tasks, nextGoals);
  };

  // Edit Modals triggers
  const openEditTaskModal = (task) => {
    setTaskToEdit(task);
    setTaskModalOpen(true);
  };

  const openEditProjectModal = (proj) => {
    setProjectToEdit(proj);
    setProjectModalOpen(true);
  };

  const openEditGoalModal = (goal) => {
    setGoalToEdit(goal);
    setGoalModalOpen(true);
  };

  const openAddTaskModal = (defaults = {}) => {
    setTaskToEdit(defaults.dueDate ? { dueDate: defaults.dueDate } : null);
    setTaskModalOpen(true);
  };

  // Page Routing Dispatches
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard 
            tasks={tasks}
            projects={projects}
            goals={goals}
            toggleTaskCompletion={toggleTaskCompletion}
            setCurrentPage={setCurrentPage}
            openAddTaskModal={() => openAddTaskModal()}
          />
        );
      case 'tasks':
        return (
          <Tasks 
            tasks={tasks}
            projects={projects}
            toggleTaskCompletion={toggleTaskCompletion}
            deleteTask={deleteTask}
            openAddTaskModal={() => openAddTaskModal()}
            openEditTaskModal={openEditTaskModal}
            updateTaskPriority={updateTaskPriority}
            updateTaskStatus={updateTaskStatus}
            globalSearchQuery={searchQuery}
          />
        );
      case 'projects':
        return (
          <Projects 
            projects={projects}
            tasks={tasks}
            deleteProject={deleteProject}
            openAddProjectModal={() => { setProjectToEdit(null); setProjectModalOpen(true); }}
            openEditProjectModal={openEditProjectModal}
          />
        );
      case 'goals':
        return (
          <Goals 
            goals={goals}
            deleteGoal={deleteGoal}
            openAddGoalModal={() => { setGoalToEdit(null); setGoalModalOpen(true); }}
            openEditGoalModal={openEditGoalModal}
            updateGoalProgress={updateGoalProgress}
          />
        );
      case 'kanban':
        return (
          <Kanban 
            tasks={tasks}
            projects={projects}
            updateTaskStatus={updateTaskStatus}
          />
        );
      case 'calendar':
        return (
          <CalendarPage 
            tasks={tasks}
            projects={projects}
            openAddTaskModal={openAddTaskModal}
          />
        );
      case 'pomodoro':
        return (
          <Pomodoro 
            profile={profile}
            updateXpAndStreak={updateXpAndStreak}
            triggerToast={triggerToast}
            addNotification={addNotification}
          />
        );
      case 'analytics':
        return (
          <Analytics 
            tasks={tasks}
            projects={projects}
            profile={profile}
          />
        );
      case 'profile':
        return (
          <Profile 
            profile={profile}
            achievements={achievements}
            tasks={tasks}
            projects={projects}
          />
        );
      case 'settings':
        return (
          <Settings 
            profile={profile}
            setProfile={setProfile}
            theme={theme}
            toggleTheme={toggleTheme}
            resetWorkspaceData={resetWorkspaceData}
            triggerToast={triggerToast}
          />
        );
      default:
        return <Dashboard tasks={tasks} projects={projects} goals={goals} toggleTaskCompletion={toggleTaskCompletion} setCurrentPage={setCurrentPage} openAddTaskModal={() => openAddTaskModal()} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar component */}
      <Sidebar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        toggleTheme={toggleTheme}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="main-wrapper">
        {/* Top Header layout */}
        <Header 
          profile={profile}
          setCurrentPage={setCurrentPage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Content area */}
        <main className="page-container">
          {renderPage()}
        </main>
      </div>

      {/* Task Creation & Editing Modal overlay */}
      <TaskModal 
        isOpen={taskModalOpen}
        onClose={() => { setTaskModalOpen(false); setTaskToEdit(null); }}
        onSave={saveTask}
        projects={projects}
        taskToEdit={taskToEdit}
      />

      {/* Project modal overlay */}
      <ProjectModal 
        isOpen={projectModalOpen}
        onClose={() => { setProjectModalOpen(false); setProjectToEdit(null); }}
        onSave={saveProject}
        projectToEdit={projectToEdit}
      />

      {/* Goal modal overlay */}
      <GoalModal 
        isOpen={goalModalOpen}
        onClose={() => { setGoalModalOpen(false); setGoalToEdit(null); }}
        onSave={saveGoal}
        goalToEdit={goalToEdit}
      />

      {/* Toast Notification Messages Container overlay */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast-message ${toast.type}`}>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
