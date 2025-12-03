import React from 'react';

const CONFETTI_COUNT = 100;
const COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef'];

const Confetti: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-50">
      {Array.from({ length: CONFETTI_COUNT }).map((_, index) => {
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          backgroundColor: COLORS[Math.floor(Math.random() * COLORS.length)],
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${2 + Math.random() * 3}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
        };
        return <div key={index} className="confetti-piece" style={style} />;
      })}
    </div>
  );
};

export default Confetti;