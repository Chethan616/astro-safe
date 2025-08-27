// UI Components for consistent styling

import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

// Button Component
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  onClick, 
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50';
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
    success: 'bg-green-600 hover:bg-green-700 text-white',
    warning: 'bg-yellow-600 hover:bg-yellow-700 text-white',
    error: 'bg-red-600 hover:bg-red-700 text-white',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

// Alert Component
export const Alert = ({ children, variant = 'info', title, className = '' }) => {
  const variants = {
    info: 'bg-blue-900/20 border-blue-500/30 text-blue-100',
    success: 'bg-green-900/20 border-green-500/30 text-green-100',
    warning: 'bg-yellow-900/20 border-yellow-500/30 text-yellow-100',
    error: 'bg-red-900/20 border-red-500/30 text-red-100',
  };

  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle,
  };

  const Icon = icons[variant];

  return (
    <div className={`p-4 rounded-lg border ${variants[variant]} ${className}`}>
      <div className="flex items-start">
        <Icon size={20} className="mr-3 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          {title && <div className="font-semibold mb-1">{title}</div>}
          {children}
        </div>
      </div>
    </div>
  );
};

// Glass Card Component
export const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Metric Card Component
export const MetricCard = ({ title, value, icon: Icon, status = 'info', className = '' }) => {
  const statusColors = {
    success: 'text-green-400',
    warning: 'text-yellow-400',
    error: 'text-red-400',
    info: 'text-blue-400',
  };

  return (
    <GlassCard className={`p-4 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <Icon size={20} className={statusColors[status]} />
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-sm text-gray-400">{title}</div>
    </GlassCard>
  );
};

// Status Badge Component
export const StatusBadge = ({ children, status = 'info', size = 'md' }) => {
  const variants = {
    success: 'bg-green-900/30 text-green-300 border-green-500/30',
    warning: 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30',
    error: 'bg-red-900/30 text-red-300 border-red-500/30',
    info: 'bg-blue-900/30 text-blue-300 border-blue-500/30',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`inline-flex items-center rounded-full border font-medium ${variants[status]} ${sizes[size]}`}>
      {children}
    </span>
  );
};

// Progress Bar Component
export const ProgressBar = ({ value, max, variant = 'primary', className = '' }) => {
  const percentage = Math.min(100, (value / max) * 100);
  
  const variants = {
    primary: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
  };

  return (
    <div className={`w-full bg-white/10 rounded-full h-2 ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-300 ${variants[variant]}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

// Section Header Component
export const SectionHeader = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`mb-6 ${className}`}>
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
    </div>
  );
};
