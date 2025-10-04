export interface Organization {
  id: string;
  name: string;
  size: number;
  industry: string;
  subscriptionTier: 'free' | 'starter' | 'growth' | 'enterprise';
  billingEmail: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'member' | 'manager' | 'admin';
  timezone: string;
  slackId?: string;
  teamsId?: string;
  anonymousId: string;
  createdAt: Date;
}

export interface Team {
  id: string;
  name: string;
  managerId: string;
  standupSchedule: string;
  pulseSchedule: string;
  bondingSchedule: string;
  createdAt: Date;
}

export interface PulseSurvey {
  id: string;
  teamId: string;
  scheduledDate: Date;
  questions: string[];
  status: 'pending' | 'active' | 'completed';
  aggregatedSentiment: number;
  createdAt: Date;
}

export interface PulseResponse {
  id: string;
  surveyId: string;
  anonymousId: string;
  responses: Record<string, number>;
  sentimentScore: number;
  flaggedForSupport: boolean;
  matchedResources: string[];
  submittedAt: Date;
}

export interface StandupEntry {
  id: string;
  userId: string;
  teamId: string;
  date: Date;
  completed: string;
  inProgress: string;
  blockers: string;
  aiSummary: string;
  createdAt: Date;
}

export interface WellnessVendor {
  id: string;
  name: string;
  category: 'yoga' | 'meditation' | 'nutrition' | 'fitness' | 'therapy';
  specialties: string[];
  bio: string;
  hourlyRate: number;
  availability: string[];
  rating: number;
  totalSessions: number;
  zoomLink: string;
  createdAt: Date;
}

export interface WellnessBooking {
  id: string;
  userId: string;
  vendorId: string;
  organizationId: string;
  scheduledTime: Date;
  duration: number;
  cost: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  meetingLink: string;
  invoiceId?: string;
  createdAt: Date;
}

export interface BondingActivity {
  id: string;
  teamId: string;
  activityTemplateId: string;
  scheduledDate: Date;
  status: 'upcoming' | 'active' | 'completed';
  participationRate: number;
  leaderboard: Array<{ userId: string; score: number }>;
  createdAt: Date;
}

export interface ActivityTemplate {
  id: string;
  name: string;
  category: 'creative' | 'competitive' | 'educational' | 'silly';
  description: string;
  duration: number;
  instructions: string;
  difficultyLevel: 'easy' | 'medium' | 'hard';
  createdAt: Date;
}

export interface DashboardMetrics {
  engagementScore: number;
  sentimentTrend: number;
  standupParticipation: number;
  wellnessUtilization: number;
  teamHealthScore: number;
  burnoutRisk: number;
}