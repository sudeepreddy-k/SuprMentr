import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loader() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '3rem' }} className="animate-in">
      <Loader2 size={48} color="var(--primary)" style={{ animation: 'spin 1.5s linear infinite' }} />
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
