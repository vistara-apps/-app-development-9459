import { 
  Organization, 
  User, 
  Team, 
  PulseSurvey, 
  PulseResponse, 
  StandupEntry, 
  WellnessVendor, 
  WellnessBooking, 
  BondingActivity, 
  ActivityTemplate,
  DashboardMetrics 
} from '../types';

export const mockOrganization: Organization = {
  id: '1',
  name: 'TechFlow Inc.',
  size: 45,
  industry: 'Technology',
  subscriptionTier: 'growth',
  billingEmail: 'billing@techflow.com',
  createdAt: new Date('2024-01-15')
};

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'sarah.manager@techflow.com',
    name: 'Sarah Chen',
    role: 'manager',
    timezone: 'America/Los_Angeles',
    slackId: 'U01234567',
    anonymousId: 'anon_1',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    email: 'alex.dev@techflow.com',
    name: 'Alex Rodriguez',
    role: 'member',
    timezone: 'America/New_York',
    slackId: 'U01234568',
    anonymousId: 'anon_2',
    createdAt: new Date('2024-01-16')
  },
  {
    id: '3',
    email: 'jamie.design@techflow.com',
    name: 'Jamie Park',
    role: 'member',
    timezone: 'Europe/London',
    slackId: 'U01234569',
    anonymousId: 'anon_3',
    createdAt: new Date('2024-01-17')
  }
];

export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Engineering',
    managerId: '1',
    standupSchedule: 'daily 9:00 AM',
    pulseSchedule: 'weekly Friday 4:00 PM',
    bondingSchedule: 'monthly 1st',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Design',
    managerId: '1',
    standupSchedule: 'daily 10:00 AM',
    pulseSchedule: 'weekly Friday 3:00 PM',
    bondingSchedule: 'monthly 15th',
    createdAt: new Date('2024-01-15')
  }
];

export const mockPulseSurveys: PulseSurvey[] = [
  {
    id: '1',
    teamId: '1',
    scheduledDate: new Date('2024-01-19'),
    questions: ['How stressed are you feeling?', 'How supported do you feel?', 'Any blockers affecting your work?'],
    status: 'completed',
    aggregatedSentiment: 3.8,
    createdAt: new Date('2024-01-19')
  }
];

export const mockPulseResponses: PulseResponse[] = [
  {
    id: '1',
    surveyId: '1',
    anonymousId: 'anon_1',
    responses: { stress: 2, support: 4, blockers: 1 },
    sentimentScore: 4,
    flaggedForSupport: false,
    matchedResources: ['Headspace Meditation', 'Team Check-in'],
    submittedAt: new Date('2024-01-19')
  },
  {
    id: '2',
    surveyId: '1',
    anonymousId: 'anon_2',
    responses: { stress: 4, support: 3, blockers: 3 },
    sentimentScore: 2,
    flaggedForSupport: true,
    matchedResources: ['Stress Management Workshop', 'Manager 1:1'],
    submittedAt: new Date('2024-01-19')
  }
];

export const mockStandupEntries: StandupEntry[] = [
  {
    id: '1',
    userId: '2',
    teamId: '1',
    date: new Date('2024-01-19'),
    completed: 'Fixed authentication bug, completed user dashboard tests',
    inProgress: 'Working on API rate limiting implementation',
    blockers: 'Waiting for design approval on new login flow',
    aiSummary: 'Good progress on auth system, blocked on design review',
    createdAt: new Date('2024-01-19')
  },
  {
    id: '2',
    userId: '3',
    teamId: '1',
    date: new Date('2024-01-19'),
    completed: 'Finalized wireframes for settings page, user research synthesis',
    inProgress: 'Creating high-fidelity mockups for dashboard redesign',
    blockers: 'None',
    aiSummary: 'Strong design progress, no current blockers',
    createdAt: new Date('2024-01-19')
  }
];

export const mockWellnessVendors: WellnessVendor[] = [
  {
    id: '1',
    name: 'Dr. Maya Patel',
    category: 'meditation',
    specialties: ['Mindfulness', 'Stress Reduction', 'Focus Training'],
    bio: 'Certified meditation instructor with 8+ years helping tech teams find balance',
    hourlyRate: 80,
    availability: ['Mon 2-6 PM', 'Wed 10 AM-2 PM', 'Fri 1-5 PM'],
    rating: 4.9,
    totalSessions: 234,
    zoomLink: 'https://zoom.us/j/maya-meditation',
    createdAt: new Date('2024-01-10')
  },
  {
    id: '2',
    name: 'Carlos Fitness',
    category: 'fitness',
    specialties: ['HIIT Workouts', 'Desk Stretches', 'Team Challenges'],
    bio: 'Personal trainer specializing in workplace wellness and remote team fitness',
    hourlyRate: 65,
    availability: ['Tue 8-11 AM', 'Thu 3-7 PM', 'Sat 9 AM-1 PM'],
    rating: 4.7,
    totalSessions: 189,
    zoomLink: 'https://zoom.us/j/carlos-fitness',
    createdAt: new Date('2024-01-12')
  },
  {
    id: '3',
    name: 'Elena Nutrition',
    category: 'nutrition',
    specialties: ['Meal Planning', 'Energy Optimization', 'Remote Work Nutrition'],
    bio: 'Registered dietitian focused on nutrition for knowledge workers',
    hourlyRate: 75,
    availability: ['Mon 10 AM-3 PM', 'Wed 9 AM-1 PM', 'Fri 11 AM-4 PM'],
    rating: 4.8,
    totalSessions: 156,
    zoomLink: 'https://zoom.us/j/elena-nutrition',
    createdAt: new Date('2024-01-08')
  }
];

export const mockWellnessBookings: WellnessBooking[] = [
  {
    id: '1',
    userId: '2',
    vendorId: '1',
    organizationId: '1',
    scheduledTime: new Date('2024-01-22 14:00'),
    duration: 60,
    cost: 80,
    status: 'scheduled',
    meetingLink: 'https://zoom.us/j/maya-meditation-session1',
    createdAt: new Date('2024-01-18')
  },
  {
    id: '2',
    userId: '3',
    vendorId: '3',
    organizationId: '1',
    scheduledTime: new Date('2024-01-24 10:00'),
    duration: 45,
    cost: 75,
    status: 'scheduled',
    meetingLink: 'https://zoom.us/j/elena-nutrition-session1',
    createdAt: new Date('2024-01-19')
  }
];

export const mockActivityTemplates: ActivityTemplate[] = [
  {
    id: '1',
    name: 'Photo Scavenger Hunt',
    category: 'creative',
    description: 'Find and photograph items around your workspace based on fun prompts',
    duration: 30,
    instructions: 'Upload photos matching the daily prompts. Most creative shots win points!',
    difficultyLevel: 'easy',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Remote Trivia Challenge',
    category: 'competitive',
    description: 'Weekly trivia covering pop culture, company facts, and random fun questions',
    duration: 25,
    instructions: 'Answer trivia questions throughout the week. Leaderboard updates in real-time!',
    difficultyLevel: 'medium',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '3',
    name: 'Skill Share Session',
    category: 'educational',
    description: 'Team members teach each other a skill or hobby in 10-minute mini sessions',
    duration: 45,
    instructions: 'Sign up to teach something you love or learn from teammates!',
    difficultyLevel: 'medium',
    createdAt: new Date('2024-01-01')
  }
];

export const mockBondingActivities: BondingActivity[] = [
  {
    id: '1',
    teamId: '1',
    activityTemplateId: '1',
    scheduledDate: new Date('2024-02-01'),
    status: 'active',
    participationRate: 0.85,
    leaderboard: [
      { userId: '3', score: 95 },
      { userId: '2', score: 87 },
      { userId: '1', score: 76 }
    ],
    createdAt: new Date('2024-02-01')
  }
];

export const mockDashboardMetrics: DashboardMetrics = {
  engagementScore: 78,
  sentimentTrend: 5,
  standupParticipation: 92,
  wellnessUtilization: 64,
  teamHealthScore: 82,
  burnoutRisk: 23
};

// Chart data for visualizations
export const sentimentTrendData = [
  { week: 'Week 1', sentiment: 3.2, engagement: 72 },
  { week: 'Week 2', sentiment: 3.8, engagement: 76 },
  { week: 'Week 3', sentiment: 3.6, engagement: 74 },
  { week: 'Week 4', sentiment: 4.1, engagement: 82 },
  { week: 'Week 5', sentiment: 3.9, engagement: 78 },
  { week: 'Week 6', sentiment: 4.2, engagement: 85 }
];

export const standupParticipationData = [
  { day: 'Mon', participation: 95 },
  { day: 'Tue', participation: 92 },
  { day: 'Wed', participation: 88 },
  { day: 'Thu', participation: 94 },
  { day: 'Fri', participation: 87 }
];

export const wellnessBookingData = [
  { category: 'Meditation', sessions: 23, growth: 12 },
  { category: 'Fitness', sessions: 18, growth: 8 },
  { category: 'Nutrition', sessions: 15, growth: 15 },
  { category: 'Therapy', sessions: 8, growth: 25 },
  { category: 'Yoga', sessions: 12, growth: -3 }
];

export const teamHealthData = [
  { metric: 'Engagement', current: 78, target: 80 },
  { metric: 'Wellness Usage', current: 64, target: 70 },
  { metric: 'Standup Rate', current: 92, target: 90 },
  { metric: 'Sentiment', current: 82, target: 75 },
  { metric: 'Bonding Rate', current: 85, target: 80 }
];