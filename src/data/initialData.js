export const initialProjects = [
  {
    id: 'p1',
    name: '🚀 FocusFlow',
    description: 'Productivity Workspace Development',
    deadline: '2026-08-20',
    color: '#6366f1',
    icon: 'Rocket',
    goal: 'Build and deploy fully functional workspace'
  },
  {
    id: 'p2',
    name: '💻 Java Mastery',
    description: 'Study OOP, Collections & Streams',
    deadline: '2026-08-30',
    color: '#3b82f6',
    icon: 'Code',
    goal: 'Pass Java certification mock test'
  },
  {
    id: 'p3',
    name: '🌿 Self Care',
    description: 'Workout, Reading & Meditating',
    deadline: '2026-08-25',
    color: '#10b981',
    icon: 'Heart',
    goal: 'Read 2 books and exercise daily'
  }
];

export const initialTasks = [
  {
    id: 't1',
    title: 'Complete Deploython UI',
    description: 'Create responsive layouts, sidebars, dashboard metrics',
    project: 'p1',
    priority: 'high',
    status: 'completed',
    dueDate: '2026-08-13',
    dueTime: '18:00',
    createdDate: '2026-08-10'
  },
  {
    id: 't2',
    title: 'Build Analytics & Charts',
    description: 'Add weekly progress chart and task status pie chart',
    project: 'p1',
    priority: 'high',
    status: 'in-progress',
    dueDate: '2026-08-15',
    dueTime: '15:00',
    createdDate: '2026-08-11'
  },
  {
    id: 't3',
    title: 'Implement Kanban Drag & Drop',
    description: 'Add drag and drop support to Kanban cards',
    project: 'p1',
    priority: 'medium',
    status: 'todo',
    dueDate: '2026-08-16',
    dueTime: '23:59',
    createdDate: '2026-08-12'
  },
  {
    id: 't4',
    title: 'Study Java Collections',
    description: 'Review List, Set, Map interfaces and hierarchy',
    project: 'p2',
    priority: 'medium',
    status: 'completed',
    dueDate: '2026-08-12',
    dueTime: '10:00',
    createdDate: '2026-08-09'
  },
  {
    id: 't5',
    title: 'Daily Workout & Yoga',
    description: '30 mins of cardio and stretching',
    project: 'p3',
    priority: 'low',
    status: 'completed',
    dueDate: '2026-08-13',
    dueTime: '08:00',
    createdDate: '2026-08-13'
  },
  {
    id: 't6',
    title: 'Deploy to Production',
    description: 'Deploy final app version to Vercel and check routes',
    project: 'p1',
    priority: 'high',
    status: 'todo',
    dueDate: '2026-08-14',
    dueTime: '18:00',
    createdDate: '2026-08-13'
  }
];

export const initialGoals = [
  {
    id: 'g1',
    title: 'Weekly Coding Hours',
    description: 'Write code for side projects and learning',
    current: 15,
    target: 20,
    unit: 'hours',
    deadline: '2026-08-16',
    status: 'in-progress'
  },
  {
    id: 'g2',
    title: 'Complete Java Chapters',
    description: 'Finish the remaining chapters in Java OOP book',
    current: 8,
    target: 10,
    unit: 'chapters',
    deadline: '2026-08-28',
    status: 'in-progress'
  },
  {
    id: 'g3',
    title: 'Focus Sessions Completed',
    description: 'Complete Pomodoro focus sessions',
    current: 4,
    target: 10,
    unit: 'sessions',
    deadline: '2026-08-16',
    status: 'in-progress'
  }
];

export const initialProfile = {
  name: 'Abhinesh',
  title: 'Developer',
  email: 'abhinesh@focusflow.io',
  xp: 820,
  nextLevelXp: 1000,
  level: 1,
  streak: 7,
  lastCompletedDate: '2026-08-13'
};

export const initialAchievements = [
  {
    id: 'a1',
    title: '🚀 First Step',
    description: 'Completed your first task successfully',
    unlocked: true,
    date: '2026-08-10',
    icon: 'Award'
  },
  {
    id: 'a2',
    title: '🔥 Consistent',
    description: 'Maintain a 7-day productivity streak',
    unlocked: true,
    date: '2026-08-13',
    icon: 'Flame'
  },
  {
    id: 'a3',
    title: '⚡ Power Worker',
    description: 'Complete 10 tasks in total',
    unlocked: false,
    date: null,
    icon: 'Zap'
  },
  {
    id: 'a4',
    title: '🎯 Goal Crusher',
    description: 'Complete a major project goal',
    unlocked: false,
    date: null,
    icon: 'Target'
  },
  {
    id: 'a5',
    title: '🍅 Focus Master',
    description: 'Complete 10 Pomodoro focus sessions',
    unlocked: false,
    date: null,
    icon: 'Timer'
  }
];

export const initialNotifications = [
  {
    id: 'n1',
    text: '🚀 FocusFlow deadline tomorrow!',
    type: 'warning',
    read: false,
    date: '2026-08-13'
  },
  {
    id: 'n2',
    text: '🔥 You maintained a 7-day productivity streak!',
    type: 'success',
    read: false,
    date: '2026-08-13'
  },
  {
    id: 'n3',
    text: '💻 Java Mastery project created',
    type: 'info',
    read: true,
    date: '2026-08-10'
  }
];
