import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { BarChart3, TrendingUp, Users, Heart, MessageSquare } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const engagementTrendData = [
  { week: 'W1', engagement: 72, sentiment: 3.2 },
  { week: 'W2', engagement: 76, sentiment: 3.8 },
  { week: 'W3', engagement: 74, sentiment: 3.6 },
  { week: 'W4', engagement: 82, sentiment: 4.1 },
  { week: 'W5', engagement: 78, sentiment: 3.9 },
  { week: 'W6', engagement: 85, sentiment: 4.2 }
];

const wellnessUtilizationData = [
  { category: 'Meditation', sessions: 23 },
  { category: 'Fitness', sessions: 18 },
  { category: 'Nutrition', sessions: 15 },
  { category: 'Therapy', sessions: 8 },
  { category: 'Yoga', sessions: 12 }
];

const teamHealthRadarData = [
  { metric: 'Engagement', current: 78, target: 80 },
  { metric: 'Wellness', current: 64, target: 70 },
  { metric: 'Standups', current: 92, target: 90 },
  { metric: 'Sentiment', current: 82, target: 75 },
  { metric: 'Bonding', current: 85, target: 80 }
];

export const AnalyticsWidget: React.FC = () => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-6 h-6 text-primary" />
          <h3 className="text-lg font-semibold">Wellbeing Analytics</h3>
        </div>
        <Badge variant="default">Real-time</Badge>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-surfaceElevated rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold">78</div>
            <div className="text-xs text-textMuted">Engagement Score</div>
            <Badge variant="success" size="sm">+5%</Badge>
          </div>
          
          <div className="bg-surfaceElevated rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-mental/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Heart className="w-4 h-4 text-mental" />
            </div>
            <div className="text-2xl font-bold">4.2</div>
            <div className="text-xs text-textMuted">Avg Sentiment</div>
            <Badge variant="success" size="sm">+0.3</Badge>
          </div>
          
          <div className="bg-surfaceElevated rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-wellness/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Users className="w-4 h-4 text-wellness" />
            </div>
            <div className="text-2xl font-bold">64%</div>
            <div className="text-xs text-textMuted">Wellness Usage</div>
            <Badge variant="warning" size="sm">-2%</Badge>
          </div>
          
          <div className="bg-surfaceElevated rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <MessageSquare className="w-4 h-4 text-accent" />
            </div>
            <div className="text-2xl font-bold">92%</div>
            <div className="text-xs text-textMuted">Standup Rate</div>
            <Badge variant="success" size="sm">+3%</Badge>
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Engagement & Sentiment Trends</h4>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementTrendData}>
                <XAxis dataKey="week" />
                <YAxis hide />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="hsl(260, 85%, 60%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(260, 85%, 60%)', strokeWidth: 0, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="sentiment" 
                  stroke="hsl(280, 60%, 65%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(280, 60%, 65%)', strokeWidth: 0, r: 4 }}
                  yAxisId="right"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Wellness Session Distribution</h4>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wellnessUtilizationData} layout="horizontal">
                <XAxis type="number" hide />
                <YAxis dataKey="category" type="category" width={60} />
                <Tooltip />
                <Bar dataKey="sessions" fill="hsl(160, 60%, 50%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Team Health Overview</h4>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={teamHealthRadarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} hide />
                <Radar
                  name="Current"
                  dataKey="current"
                  stroke="hsl(260, 85%, 60%)"
                  fill="hsl(260, 85%, 60%)"
                  fillOpacity={0.2}
                />
                <Radar
                  name="Target"
                  dataKey="target"
                  stroke="hsl(142, 71%, 45%)"
                  fill="hsl(142, 71%, 45%)"
                  fillOpacity={0.1}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Key Insights</h4>
          <div className="space-y-2">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
              <div>
                <div className="text-sm font-medium">Sentiment up 15% after team bonding</div>
                <div className="text-xs text-textMuted">Photo scavenger hunt boosted team morale significantly</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
              <div>
                <div className="text-sm font-medium">3 team members flagged for support</div>
                <div className="text-xs text-textMuted">Pulse survey indicates elevated stress levels</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <div>
                <div className="text-sm font-medium">Standup participation exceeds target</div>
                <div className="text-xs text-textMuted">Async format increased engagement by 12%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};