import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ErrorMessage({ message }) {
  return (
    <div className="glass-panel animate-in" style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      background: 'rgba(239, 68, 68, 0.1)',
      borderColor: 'rgba(239, 68, 68, 0.2)',
      color: '#f87171',
      padding: '1rem 1.5rem',
      animationDelay: '100ms'
    }}>
      <AlertCircle size={24} style={{ flexShrink: 0 }} />
      <p style={{ margin: 0, fontWeight: '500', lineHeight: 1.4 }}>{message}</p>
    </div>
  );
}
