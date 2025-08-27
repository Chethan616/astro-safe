// Professional iOS-style UI Components
import React from 'react';
import { 
  ChevronRight, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock,
  Zap,
  Globe,
  Satellite,
  Rocket,
  Activity,
  TrendingUp,
  Shield,
  AlertCircle
} from 'lucide-react';

// Glass Card Component
export const GlassCard = ({ children, className = '', blur = true, ...props }) => (
  <div 
    className={`
      bg-white/5 backdrop-blur-md border border-white/10 
      rounded-2xl shadow-ios-lg hover:shadow-ios-xl 
      transition-all duration-300 hover:bg-white/10 
      ${blur ? 'backdrop-blur-md' : ''} 
      ${className}
    `} 
    {...props}
  >
    {children}
  </div>
);

// Status Badge Component
export const StatusBadge = ({ 
  status = 'neutral', 
  children, 
  size = 'md',
  variant = 'default',
  className = '' 
}) => {
  const statusColors = {
    success: 'bg-green-500/20 text-green-400 border-green-500/30',
    warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    error: 'bg-red-500/20 text-red-400 border-red-500/30',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    neutral: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    active: 'bg-green-500/20 text-green-400 border-green-500/30 animate-pulse-slow',
    critical: 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse-slow'
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const variants = {
    default: 'border rounded-full',
    pill: 'rounded-full',
    rounded: 'rounded-lg border'
  };

  return (
    <span 
      className={`
        inline-flex items-center font-medium
        ${statusColors[status]} 
        ${sizes[size]} 
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

// Professional Button Component
export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  ...props 
}) => {
  const variants = {
    primary: `
      bg-white text-black hover:bg-gray-100 
      border border-white/20 shadow-ios
    `,
    secondary: `
      bg-white/10 text-white hover:bg-white/20 
      border border-white/20 backdrop-blur-sm
    `,
    ghost: `
      bg-transparent text-white hover:bg-white/10 
      border border-transparent hover:border-white/20
    `,
    danger: `
      bg-red-500/20 text-red-400 hover:bg-red-500/30 
      border border-red-500/30
    `
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-base rounded-xl',
    lg: 'px-6 py-3 text-lg rounded-2xl'
  };

  return (
    <button 
      className={`
        inline-flex items-center justify-center gap-2
        font-medium transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-blue-500/50
        ${variants[variant]} 
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
      {Icon && !loading && <Icon size={16} />}
      {children}
    </button>
  );
};

// Data Card Component
export const DataCard = ({ 
  title, 
  value, 
  subtitle, 
  trend, 
  icon: Icon,
  status = 'neutral',
  className = '' 
}) => (
  <GlassCard className={`p-6 ${className}`}>
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="p-2 bg-white/10 rounded-xl">
            <Icon size={20} className="text-white" />
          </div>
        )}
        <h3 className="text-sm font-medium text-gray-300">{title}</h3>
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-xs">
          <TrendingUp size={12} className={trend > 0 ? 'text-green-400' : 'text-red-400'} />
          <span className={trend > 0 ? 'text-green-400' : 'text-red-400'}>
            {Math.abs(trend)}%
          </span>
        </div>
      )}
    </div>
    
    <div className="space-y-1">
      <div className="text-2xl font-bold text-white">{value}</div>
      {subtitle && <div className="text-sm text-gray-400">{subtitle}</div>}
    </div>
    
    <StatusBadge status={status} size="sm" className="mt-3">
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </StatusBadge>
  </GlassCard>
);

// Alert Component
export const Alert = ({ 
  variant = 'info', 
  title, 
  children, 
  dismissible = false,
  onDismiss,
  className = '' 
}) => {
  const variants = {
    info: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
    success: 'bg-green-500/10 border-green-500/20 text-green-300',
    warning: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300',
    error: 'bg-red-500/10 border-red-500/20 text-red-300'
  };

  const icons = {
    info: AlertCircle,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle
  };

  const Icon = icons[variant];

  return (
    <div className={`rounded-2xl border p-4 ${variants[variant]} ${className}`}>
      <div className="flex items-start gap-3">
        <Icon size={20} className="flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          {title && <h4 className="font-semibold mb-1">{title}</h4>}
          <div className="text-sm opacity-90">{children}</div>
        </div>
        {dismissible && (
          <button 
            onClick={onDismiss}
            className="flex-shrink-0 p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <XCircle size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

// Progress Bar Component
export const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  variant = 'primary',
  size = 'md',
  showValue = false,
  className = '' 
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const variants = {
    primary: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500'
  };

  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };

  return (
    <div className={`w-full ${className}`}>
      <div className={`bg-white/10 rounded-full overflow-hidden ${sizes[size]}`}>
        <div 
          className={`h-full transition-all duration-500 ${variants[variant]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && (
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{value}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
};

// List Item Component
export const ListItem = ({ 
  children, 
  subtitle, 
  value,
  status,
  chevron = false,
  onClick,
  className = '' 
}) => (
  <div 
    className={`
      flex items-center justify-between p-4 rounded-xl
      hover:bg-white/5 transition-colors cursor-pointer
      ${onClick ? 'cursor-pointer' : 'cursor-default'}
      ${className}
    `}
    onClick={onClick}
  >
    <div className="flex-1">
      <div className="text-sm font-medium text-white">{children}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
    </div>
    
    <div className="flex items-center gap-3">
      {value && <div className="text-sm text-gray-300">{value}</div>}
      {status && <StatusBadge status={status} size="sm">{status}</StatusBadge>}
      {chevron && <ChevronRight size={16} className="text-gray-400" />}
    </div>
  </div>
);

// Loading Spinner Component
export const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <div className={`${sizes[size]} ${className}`}>
      <div className="w-full h-full border-2 border-white/20 border-t-white rounded-full animate-spin" />
    </div>
  );
};

// Section Header Component
export const SectionHeader = ({ 
  title, 
  subtitle, 
  action,
  className = '' 
}) => (
  <div className={`flex items-center justify-between mb-6 ${className}`}>
    <div>
      <h2 className="text-xl font-bold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

// Metric Card Component
export const MetricCard = ({ 
  title, 
  value, 
  change,
  changeType = 'neutral',
  icon: Icon,
  className = '' 
}) => (
  <GlassCard className={`p-4 ${className}`}>
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-medium text-gray-300">{title}</h3>
      {Icon && <Icon size={18} className="text-gray-400" />}
    </div>
    
    <div className="flex items-end justify-between">
      <div className="text-2xl font-bold text-white">{value}</div>
      {change && (
        <div className={`text-xs flex items-center gap-1 ${
          changeType === 'positive' ? 'text-green-400' : 
          changeType === 'negative' ? 'text-red-400' : 'text-gray-400'
        }`}>
          <TrendingUp size={12} />
          {change}
        </div>
      )}
    </div>
  </GlassCard>
);

export default {
  GlassCard,
  StatusBadge,
  Button,
  DataCard,
  Alert,
  ProgressBar,
  ListItem,
  LoadingSpinner,
  SectionHeader,
  MetricCard
};
