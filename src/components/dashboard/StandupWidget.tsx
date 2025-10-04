import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MessageSquare, Send, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const participationData = [
  { day: 'Mon', participation: 95 },
  { day: 'Tue', participation: 92 },
  { day: 'Wed', participation: 88 },
  { day: 'Thu', participation: 94 },
  { day: 'Fri', participation: 87 }
];

const standupEntries = [
  {
    user: 'Alex Rodriguez',
    completed: 'Fixed authentication bug, completed user dashboard tests',
    inProgress: 'Working on API rate limiting implementation',
    blockers: 'Waiting for design approval on new login flow',
    time: '9:15 AM',
    hasBlockers: true
  },
  {
    user: 'Jamie Park',
    completed: 'Finalized wireframes for settings page, user research synthesis',
    inProgress: 'Creating high-fidelity mockups for dashboard redesign',
    blockers: 'None',
    time: '9:22 AM',
    hasBlockers: false
  }
];

export const StandupWidget: React.FC = () => {
  const [standupForm, setStandupForm] = useState({
    completed: '',
    inProgress: '',
    blockers: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setShowForm(false);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setStandupForm(prev => ({ ...prev, [field]: value }));
  };

  if (showForm) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <MessageSquare className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-semibold">Daily Standup</h3>
          </div>
          <Badge variant="default">Due Today</Badge>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">What did you complete yesterday?</label>
            <textarea
              className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
              placeholder="List your completed tasks..."
              value={standupForm.completed}
              onChange={(e) => handleInputChange('completed', e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">What are you working on today?</label>
            <textarea
              className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
              placeholder="Describe your current tasks..."
              value={standupForm.inProgress}
              onChange={(e) => handleInputChange('inProgress', e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Any blockers?</label>
            <textarea
              className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={2}
              placeholder="None, or describe what's blocking you..."
              value={standupForm.blockers}
              onChange={(e) => handleInputChange('blockers', e.target.value)}
            />
          </div>

          <div className="flex space-x-3">
            <Button type="submit" className="flex-1">
              <Send className="w-4 h-4 mr-2" />
              Submit Standup
            </Button>
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <MessageSquare className="w-6 h-6 text-primary" />
          <h3 className="text-lg font-semibold">Async Standup Autopilot</h3>
        </div>
        <div className="flex items-center space-x-2">
          {isSubmitted ? (
            <Badge variant="success">
              <CheckCircle className="w-3 h-3 mr-1" />
              Submitted
            </Badge>
          ) : (
            <Badge variant="warning">
              <Clock className="w-3 h-3 mr-1" />
              Pending
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-surfaceElevated rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium">Today's Standup</h4>
            <Button size="sm" onClick={() => setShowForm(true)}>
              Submit Update
            </Button>
          </div>
          
          <div className="text-sm text-textMuted">
            Daily standup due at 9:00 AM • Takes ~2 minutes
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Team Updates</h4>
          <div className="space-y-3">
            {standupEntries.map((entry, index) => (
              <div key={index} className="border-l-2 border-border pl-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{entry.user}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-textMuted">{entry.time}</span>
                    {entry.hasBlockers && (
                      <AlertCircle className="w-4 h-4 text-warning" />
                    )}
                  </div>
                </div>
                <div className="space-y-1 text-xs text-textMuted">
                  <div><strong>Completed:</strong> {entry.completed}</div>
                  <div><strong>In Progress:</strong> {entry.inProgress}</div>
                  {entry.blockers !== 'None' && (
                    <div className="text-warning"><strong>Blockers:</strong> {entry.blockers}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">This Week's Participation</h4>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={participationData}>
                <XAxis dataKey="day" />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="participation" fill="hsl(260, 85%, 60%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between items-center mt-3">
            <span className="text-sm text-textMuted">Average: 91% participation</span>
            <Badge variant="success">+3% vs last week</Badge>
          </div>
        </div>
      </div>
    </Card>
  );
};