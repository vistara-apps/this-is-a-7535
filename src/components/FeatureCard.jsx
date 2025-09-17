import React from 'react';

const FeatureCard = ({ 
  title, 
  description, 
  icon: Icon, 
  onClick, 
  variant = 'elevated',
  className = '',
  children 
}) => {
  const baseClasses = "bg-surface rounded-lg p-6 transition-all duration-base ease-custom cursor-pointer";
  
  const variantClasses = {
    elevated: "shadow-card hover:shadow-modal hover:-translate-y-1",
    interactive: "border border-muted/20 hover:border-primary/50 hover:bg-primary/5"
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {Icon && (
        <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      )}
      
      {title && (
        <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      )}
      
      {description && (
        <p className="text-muted text-sm mb-4">{description}</p>
      )}
      
      {children}
    </div>
  );
};

export default FeatureCard;