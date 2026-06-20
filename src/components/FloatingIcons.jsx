import React from 'react';
import '../styles/FloatingIcons.css';

export function FloatingIcons() {
  const icons = ['🍗', '🥛', '🥚', '🥜', '🍽️', '🐟', '🥩', '🍚', '🥕'];

  return (
    <div className="floating-icons-container">
      {icons.map((icon, index) => (
        <div
          key={index}
          className="floating-icon"
          style={{ '--delay': `${index}s` }}
        >
          {icon}
        </div>
      ))}
    </div>
  );
}
