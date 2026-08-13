import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flame, Check } from 'lucide-react';

const Pomodoro = ({ profile, updateXpAndStreak, triggerToast, addNotification }) => {
  const [mode, setMode] = useState('focus'); // focus, break, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(() => {
    const saved = localStorage.getItem('pomodoro_sessions_today');
    return saved ? Number(saved) : 0;
  });

  const timerRef = useRef(null);

  // Time preset configurations in seconds
  const modeTimes = {
    focus: 25 * 60,
    break: 5 * 60,
    longBreak: 15 * 60
  };

  // Switch modes
  const handleModeChange = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(modeTimes[newMode]);
  };

  // Toggle active
  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  // Reset timer
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(modeTimes[mode]);
  };

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Web Audio synthesizer tone generator
  const playAlertTone = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      // First beep
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      gain1.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.35);

      // Second beep
      setTimeout(() => {
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1046.50, audioCtx.currentTime); // C6 note
        gain2.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.start();
        osc2.stop(audioCtx.currentTime + 0.45);
      }, 350);

    } catch (e) {
      console.warn('Web Audio Context failed or blocked:', e);
    }
  };

  // Timer Tick implementation
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      playAlertTone();
      
      if (mode === 'focus') {
        const nextSessions = sessionsCompleted + 1;
        setSessionsCompleted(nextSessions);
        localStorage.setItem('pomodoro_sessions_today', String(nextSessions));
        
        // Reward user
        updateXpAndStreak(100); // 100 XP award!
        triggerToast('🍅 Focus session completed! +100 XP', 'success');
        addNotification('🍅 Focus session completed successfully! Great job staying focused.', 'success');
        
        // Auto set to short break
        setMode('break');
        setTimeLeft(modeTimes.break);
      } else {
        triggerToast('🔋 Break completed! Ready to focus?', 'info');
        addNotification('🔋 Break finished. Time to get back to work!', 'info');
        setMode('focus');
        setTimeLeft(modeTimes.focus);
      }
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft, mode]);

  const totalMinutes = sessionsCompleted * 25;

  return (
    <div className="page-container" style={{ padding: 0 }}>
      {/* Title */}
      <div className="page-header-actions" style={{ marginBottom: '20px' }}>
        <div className="page-title">
          <h1>Pomodoro Focus</h1>
          <p>Utilize the 25-minute Pomodoro method to maximize high-concentration block times.</p>
        </div>
      </div>

      <div className="pomodoro-wrapper">
        {/* Modes Navigation */}
        <div className="pomodoro-modes">
          <button 
            className={`pomodoro-mode-btn ${mode === 'focus' ? 'active' : ''}`}
            onClick={() => handleModeChange('focus')}
          >
            🍅 Focus Session (25m)
          </button>
          <button 
            className={`pomodoro-mode-btn ${mode === 'break' ? 'active' : ''}`}
            onClick={() => handleModeChange('break')}
          >
            ☕ Short Break (5m)
          </button>
          <button 
            className={`pomodoro-mode-btn ${mode === 'longBreak' ? 'active' : ''}`}
            onClick={() => handleModeChange('longBreak')}
          >
            🛋️ Long Break (15m)
          </button>
        </div>

        {/* Circular Countdown visual */}
        <div 
          className="pomodoro-timer-circle"
          style={{ 
            borderColor: mode === 'focus' ? 'var(--primary)' : 'var(--success)',
            borderTopColor: 'transparent'
          }}
        >
          {formatTime(timeLeft)}
        </div>

        {/* Controls row */}
        <div className="pomodoro-controls">
          <button 
            onClick={toggleTimer} 
            className="btn-primary" 
            style={{ 
              padding: '12px 24px', 
              fontSize: '1rem', 
              background: isActive ? 'var(--warning)' : 'var(--primary)',
              boxShadow: 'none'
            }}
          >
            {isActive ? (
              <>
                <Pause size={18} />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={18} />
                <span>Start Focus</span>
              </>
            )}
          </button>

          <button 
            onClick={resetTimer} 
            className="btn-secondary" 
            style={{ padding: '12px 20px' }}
          >
            <RotateCcw size={18} />
          </button>
        </div>

        {/* Gamified Completed sessions count */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', borderTop: '1px solid var(--border-color)', width: '100%', paddingTop: '24px' }}>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Focus Sessions Completed Today</h4>
          
          <div className="tomato-icons-row">
            {sessionsCompleted === 0 ? (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No focus sessions completed today. Let's start one!</span>
            ) : (
              Array.from({ length: Math.min(10, sessionsCompleted) }).map((_, i) => (
                <span key={i} className="tomato-icon" title="Completed Session">🍅</span>
              ))
            )}
            {sessionsCompleted > 10 && (
              <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>+ {sessionsCompleted - 10}</span>
            )}
          </div>

          {sessionsCompleted > 0 && (
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              {sessionsCompleted} sessions · {totalMinutes} focus minutes completed today!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pomodoro;
