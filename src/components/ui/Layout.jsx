import React from 'react';

const Layout = ({ children, maxWidth = 'md', className = '' }) => {
  const maxWidths = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  };

  return (
    <div className={`min-h-screen bg-neutral-50 safe-area-top safe-area-bottom`}>
      <div className={`mx-auto ${maxWidths[maxWidth]} px-4 py-6 ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
