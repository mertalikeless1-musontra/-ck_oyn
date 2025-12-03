import React, { useMemo } from 'react';
import './AnimatedBackground.css';

const SHAPE_COUNT = 30;
const COLORS = [
    'rgba(255, 195, 0, 0.7)',   // Amber
    'rgba(255, 215, 0, 0.7)',   // Gold
    'rgba(255, 165, 0, 0.7)',   // Orange
    'rgba(255, 179, 71, 0.7)',  // Apricot/Peach
    'rgba(255, 191, 0, 0.7)',   // Deep Saffron
];

const AnimatedBackground: React.FC = () => {
  const shapes = useMemo(() => {
    return Array.from({ length: SHAPE_COUNT }).map((_, i) => {
      const size = 40 + Math.random() * 80;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];

      return {
        id: i,
        style: {
          left: `${Math.random() * 100}vw`,
          width: `${size}px`,
          height: `${size}px`, // Square for hexagon clip-path
          '--shape-color': color,
          animationDelay: `${Math.random() * 20}s`,
          animationDuration: `${20 + Math.random() * 15}s`,
          '--x-sway': `${(Math.random() - 0.5) * 80}px`,
          '--rotation': `${(Math.random() - 0.5) * 180}deg`,
        } as React.CSSProperties,
      };
    });
  }, []);

  return (
    <div className="background-shapes">
      {shapes.map(shape => (
        <div key={shape.id} className="shape" style={shape.style} />
      ))}
    </div>
  );
};

export default AnimatedBackground;