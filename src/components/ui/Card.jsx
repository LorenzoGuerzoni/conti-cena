import React from 'react';

const Card = ({ children, className = '', onClick, hover = false }) => {
  const baseStyles = 'bg-white rounded-card shadow-card p-4';
  const hoverStyles = hover ? 'cursor-pointer hover:shadow-card-hover transition-shadow duration-200' : '';

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
