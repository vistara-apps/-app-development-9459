import React from 'react';
import { MetricCard } from '../dashboard/MetricCard';
import { PulseWidget } from '../dashboard/PulseWidget';
import { StandupWidget } from '../dashboard/StandupWidget';
import { WellnessWidget } from '../dashboard/WellnessWidget';
import { BondingWidget } from '../dashboard/BondingWidget';
import { AnalyticsWidget } from '../dashboard/AnalyticsWidget';
import { Heart, MessageSquare, Users, BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { mockDashboardMetrics } from '../../data/mockData';

export const Dashboard: React.FC = () => {
  const metrics = mockDashboardMetrics;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Team Wellness Dashboard</h1>
        <p className="text-textMuted">Monitor your team's health and engagement in real-time</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <MetricCard
          title="Engagement Score"
          value={`${metrics.engagementScore}/100`}
          trend={{ value: metrics.sentimentTrend, direction: 'up', period: 'this week' }}
          icon={<TrendingUp className="w-5 h-5 text-primary" />}
          variant="default"
        />
        
        <MetricCard
          title="Mental Health"
          value="4.2/5.0"
          subtitle="Average sentiment"
          trend={{ value: 8, direction: 'up', period: 'this month' }}
          icon={<Heart className="w-5 h-5 text-mental" />}
          variant="mental"
        />
        
        <MetricCard
          title="Standup Rate"
          value={`${metrics.standupParticipation}%`}
          subtitle="Weekly average"
          trend={{ value: 3, direction: 'up', period: 'vs last week' }}
          icon={<MessageSquare className="w-5 h-5 text-primary" />}
          variant="default"
        />
        
        <MetricCard
          title="Wellness Usage"
          value={`${metrics.wellnessUtilization}%`}
          subtitle="Team participation"
          trend={{ value: 2, direction: 'down', period: 'this month' }}
          icon={<Users className="w-5 h-5 text-wellness" />}
          variant="wellness"
        />
        
        <MetricCard
          title="Burnout Risk"
          value={`${metrics.burnoutRisk}%`}
          subtitle="Team average"
          trend={{ value: 5, direction: 'down', period: 'this month' }}
          icon={<Heart className="w-5 h-5 text-error" />}
          variant="success"
        />
        
        <MetricCard
          title="Team Bonding"
          value="85%"
          subtitle="Activity completion"
          trend={{ value: 12, direction: 'up', period: 'this month' }}
          icon={<Calendar className="w-5 h-5 text-accent" />}
          variant="default"
        />
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        <div className="lg:col-span-1">
          <PulseWidget />
        </div>
        
        <div className="lg:col-span-1">
          <StandupWidget />
        </div>
        
        <div className="lg:col-span-1">
          <WellnessWidget />
        </div>
        
        <div className="lg:col-span-1">
          <BondingWidget />
        </div>
        
        <div className="lg:col-span-2 xl:col-span-2">
          <AnalyticsWidget />
        </div>
      </div>
    </div>
  );
};