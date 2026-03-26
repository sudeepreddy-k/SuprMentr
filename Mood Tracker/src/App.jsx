import { useState, useEffect } from 'react';
import { Smile, Frown, Angry, CloudRain, Sun, Zap, Coffee, Heart } from 'lucide-react';

const MOODS = [
  {
    id: 'happy',
    label: 'Happy',
    icon: Smile,
    color: '#3b82f6', // Blue
    bg: '#0f172a',
    message: "That's wonderful!",
    quote: "Happiness is not something ready made. It comes from your own actions."
  },
  {
    id: 'calm',
    label: 'Calm',
    icon: Coffee,
    color: '#10b981', // Emerald
    bg: '#064e3b',
    message: "Peaceful vibes.",
    quote: "Calmness is the cradle of power."
  },
  {
    id: 'energetic',
    label: 'Energetic',
    icon: Zap,
    color: '#f59e0b', // Amber
    bg: '#451a03',
    message: "Let's go!",
    quote: "Energy and persistence conquer all things."
  },
  {
    id: 'sad',
    label: 'Sad',
    icon: Frown,
    color: '#6366f1', // Indigo
    bg: '#1e1b4b',
    message: "It's okay to feel down.",
    quote: "Every cloud has a silver lining."
  },
  {
    id: 'angry',
    label: 'Angry',
    icon: Angry,
    color: '#ef4444', // Red
    bg: '#450a0a',
    message: "Take a deep breath.",
    quote: "For every minute you remain angry, you give up sixty seconds of peace of mind."
  },
  {
    id: 'loved',
    label: 'Loved',
    icon: Heart,
    color: '#ec4899', // Pink
    bg: '#4c0519',
    message: "Love is in the air!",
    quote: "The greatest thing you'll ever learn is just to love and be loved in return."
  }
];

function App() {
  const [selectedMood, setSelectedMood] = useState(null);

  // Update CSS variables on the root when mood changes
  useEffect(() => {
    const root = document.documentElement;
    if (selectedMood) {
      root.style.setProperty('--bg-color', selectedMood.bg);
      root.style.setProperty('--accent-color', selectedMood.color);
    } else {
      root.style.setProperty('--bg-color', '#0f172a');
      root.style.setProperty('--accent-color', '#3b82f6');
    }
  }, [selectedMood]);

  return (
    <>
      <div 
        className="decoration" 
        style={{ 
          top: '10%', left: '20%', width: '300px', height: '300px', 
          background: selectedMood ? selectedMood.color : '#3b82f6',
          opacity: 0.1
        }} 
      />
      <div 
        className="decoration" 
        style={{ 
          bottom: '10%', right: '20%', width: '400px', height: '400px', 
          background: selectedMood ? selectedMood.color : '#8b5cf6',
          opacity: 0.1
        }} 
      />
      
      <div className="glass-panel">
        <h1>How are you feeling today?</h1>
        <p className="subtitle">Select the mood that best matches your current state.</p>
        
        <div className="mood-grid">
          {MOODS.map((mood) => {
            const Icon = mood.icon;
            const isActive = selectedMood?.id === mood.id;
            
            return (
              <button
                key={mood.id}
                className={`mood-btn ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedMood(mood)}
                style={isActive ? { '--accent-color': mood.color } : {}}
              >
                <div className="mood-icon-wrapper">
                  <Icon size={24} color={isActive ? '#ffffff' : mood.color} />
                </div>
                <span className="mood-label" style={{ color: isActive ? '#fff' : 'var(--text-main)' }}>
                  {mood.label}
                </span>
              </button>
            );
          })}
        </div>
        
        {selectedMood && (
          <div className="response-area" key={selectedMood.id}>
            <div className="response-message" style={{ color: selectedMood.color }}>
              {selectedMood.message}
            </div>
            <div className="response-quote">
              "{selectedMood.quote}"
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
