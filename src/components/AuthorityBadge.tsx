import React from 'react';

interface AuthorityBadgeProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'excellence' | 'certified' | 'verified';
}

const AuthorityBadge: React.FC<AuthorityBadgeProps> = ({ 
  className = '', 
  size = 'md',
  variant = 'excellence'
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  };

  const variantConfig = {
    excellence: {
      text: 'World Cup Host Cities Certified Local Excellence',
      icon: '🏆',
      gradient: 'from-primary-500 to-primary-600'
    },
    certified: {
      text: 'FIFA 2026 Certified',
      icon: '⚽',
      gradient: 'from-accent-500 to-accent-600'
    },
    verified: {
      text: 'Local Guide Verified',
      icon: '✓',
      gradient: 'from-primary-400 to-primary-500'
    }
  };

  const config = variantConfig[variant];

  return (
    <div 
      className={`
        inline-flex items-center gap-1.5 
        bg-gradient-to-r ${config.gradient}
        text-white font-semibold rounded-full
        shadow-badge hover:shadow-authority
        transition-all duration-300 ease-in-out
        authority-glow
        ${sizeClasses[size]}
        ${className}
      `}
      role="img"
      aria-label={config.text}
    >
      <span className="text-lg leading-none" role="img" aria-hidden="true">
        {config.icon}
      </span>
      <span className="whitespace-nowrap font-bold">
        {size === 'sm' ? 'Certified Excellence' : config.text}
      </span>
    </div>
  );
};

export default AuthorityBadge;