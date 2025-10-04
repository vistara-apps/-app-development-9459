import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
    period: string;
  };
  variant?: 'default' | 'success' | 'warning' | 'error' | 'mental' | 'wellness';
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  variant = 'default',
  icon
}) => {
  const getTrendColor = (direction: 'up' | 'down') => {
    return direction === 'up' ? 'success' : 'error';
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-textMuted">{title}</h3>
        {icon && (
          <div className="p-2 rounded-lg bg-surfaceElevated">
            {icon}
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="text-3xl font-bold text-text">{value}</div>
        
        {subtitle && (
          <p className="text-sm text-textMuted">{subtitle}</p>
        )}
        
        {trend && (
          <div className="flex items-center space-x-1">
            {trend.direction === 'up' ? (
              <TrendingUp className="w-4 h-4 text-success" />
            ) : (
              <TrendingDown className="w-4 h-4 text-error" />
            )}
            <Badge variant={getTrendColor(trend.direction)} size="sm">
              {trend.value}% {trend.period}
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
};