import React from 'react';

export function FeatureCard({ 
  title, 
  description, 
  icon: Icon, 
  onClick, 
  variant = 'elevated',
  className = '',
  children,
  disabled = false
}) {
  const baseClasses = `
    p-lg rounded-xl border transition-all duration-200 
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `;
  
  const variantClasses = {
    elevated: `
      bg-surface border-gray-100 shadow-card hover:shadow-lg 
      ${!disabled && 'hover:border-primary/20 hover:-translate-y-0.5'}
    `,
    interactive: `
      bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 
      ${!disabled && 'hover:from-primary/10 hover:to-accent/10 hover:border-primary/30'}
    `
  };
  
  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]}`}
      onClick={disabled ? undefined : onClick}
    >
      <div className="flex items-start gap-md">
        {Icon && (
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        )}
        <div className="flex-1">
          <h3 className="font-semibold text-text mb-xs">{title}</h3>
          {description && (
            <p className="text-sm text-muted mb-md">{description}</p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}