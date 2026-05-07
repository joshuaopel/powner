import { TeamMember, Task, FeedItem, Sprint } from './types';

export const seedMembers: TeamMember[] = [
  { id: 'm1', name: 'Alex Rivera', role: 'Frontend Engineer', avatar: 'AR', avatarColor: '#6366f1', status: 'busy', currentFocus: 'Redesigning dashboard components', email: 'alex@team.dev' },
  { id: 'm2', name: 'Sam Chen', role: 'Backend Engineer', avatar: 'SC', avatarColor: '#10b981', status: 'available', currentFocus: 'API performance audit', email: 'sam@team.dev' },
  { id: 'm3', name: 'Jordan Lee', role: 'Designer', avatar: 'JL', avatarColor: '#f59e0b', status: 'focus', currentFocus: 'Design system v2', email: 'jordan@team.dev' },
  { id: 'm4', name: 'Morgan Kim', role: 'QA Engineer', avatar: 'MK', avatarColor: '#ec4899', status: 'available', currentFocus: 'Sprint regression testing', email: 'morgan@team.dev' },
  { id: 'm5', name: 'Taylor Patel', role: 'DevOps', avatar: 'TP', avatarColor: '#14b8a6', status: 'ooo', currentFocus: 'Back Friday', email: 'taylor@team.dev' },
];

export const seedSprints: Sprint[] = [
  { id: 's1', name: 'Sprint 12', goal: 'Ship dashboard redesign and API v2', startDate: '2026-04-28', endDate: '2026-05-09', status: 'active' },
  { id: 's2', name: 'Sprint 13', goal: 'Mobile responsiveness and performance', startDate: '2026-05-12', endDate: '2026-05-23', status: 'planned' },
];

export const seedTasks: Task[] = [
  { id: 't1', title: 'Redesign dashboard header', description: 'Update header layout to match new design system', status: 'in_progress', priority: 'high', assigneeId: 'm1', sprintId: 's1', tags: ['frontend', 'design'], createdAt: '2026-04-28T09:00:00Z', updatedAt: '2026-05-05T10:00:00Z' },
  { id: 't2', title: 'Auth API rate limiting', description: 'Add rate limiting to login and refresh endpoints', status: 'review', priority: 'critical', assigneeId: 'm2', sprintId: 's1', tags: ['backend', 'security'], createdAt: '2026-04-29T09:00:00Z', updatedAt: '2026-05-06T14:00:00Z' },
  { id: 't3', title: 'Component library tokens', description: 'Define colour, spacing and type tokens in Figma and code', status: 'in_progress', priority: 'high', assigneeId: 'm3', sprintId: 's1', tags: ['design', 'frontend'], createdAt: '2026-04-29T10:00:00Z', updatedAt: '2026-05-04T11:00:00Z' },
  { id: 't4', title: 'Regression test suite', description: 'Run full regression on all auth and dashboard flows', status: 'todo', priority: 'medium', assigneeId: 'm4', sprintId: 's1', tags: ['qa'], createdAt: '2026-04-30T09:00:00Z', updatedAt: '2026-04-30T09:00:00Z' },
  { id: 't5', title: 'CI pipeline optimisation', description: 'Reduce build time by parallelising test jobs', status: 'done', priority: 'medium', assigneeId: 'm5', sprintId: 's1', tags: ['devops'], createdAt: '2026-04-28T08:00:00Z', updatedAt: '2026-05-02T16:00:00Z' },
  { id: 't6', title: 'Dark mode support', description: 'Implement dark mode using CSS custom properties', status: 'backlog', priority: 'low', assigneeId: 'm1', sprintId: 's2', tags: ['frontend'], createdAt: '2026-05-01T09:00:00Z', updatedAt: '2026-05-01T09:00:00Z' },
  { id: 't7', title: 'Database query caching', description: 'Add Redis caching layer for frequently queried data', status: 'backlog', priority: 'high', assigneeId: 'm2', sprintId: 's2', tags: ['backend', 'performance'], createdAt: '2026-05-02T09:00:00Z', updatedAt: '2026-05-02T09:00:00Z' },
  { id: 't8', title: 'Mobile nav redesign', description: 'Redesign mobile navigation for smaller screens', status: 'todo', priority: 'medium', assigneeId: null, sprintId: 's2', tags: ['design', 'mobile'], createdAt: '2026-05-03T09:00:00Z', updatedAt: '2026-05-03T09:00:00Z' },
];

export const seedFeed: FeedItem[] = [
  { id: 'f1', type: 'win', content: 'CI pipeline is down from 18 min to 7 min!', authorId: 'm5', taskId: 't5', createdAt: '2026-05-02T16:30:00Z' },
  { id: 'f2', type: 'update', content: 'Auth rate limiting PR is up for review — needs two approvals', authorId: 'm2', taskId: 't2', createdAt: '2026-05-06T14:10:00Z' },
  { id: 'f3', type: 'blocker', content: 'Blocked on design tokens — waiting for Figma export script', authorId: 'm1', taskId: 't1', createdAt: '2026-05-06T15:00:00Z' },
  { id: 'f4', type: 'update', content: 'Design system tokens doc drafted, will share end of day', authorId: 'm3', taskId: 't3', createdAt: '2026-05-07T09:15:00Z' },
  { id: 'f5', type: 'comment', content: 'Sprint 12 looking good, on track for Friday cutoff', authorId: 'm1', taskId: null, createdAt: '2026-05-07T09:45:00Z' },
];
