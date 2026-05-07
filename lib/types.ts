export type MemberStatus = 'available' | 'busy' | 'ooo' | 'focus';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string; // initials fallback
  avatarColor: string;
  status: MemberStatus;
  currentFocus: string;
  email: string;
}

export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string | null;
  sprintId: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type FeedItemType = 'update' | 'blocker' | 'win' | 'comment' | 'task_created' | 'task_moved';

export interface FeedItem {
  id: string;
  type: FeedItemType;
  content: string;
  authorId: string;
  taskId: string | null;
  createdAt: string;
}

export type SprintStatus = 'planned' | 'active' | 'completed';

export interface Sprint {
  id: string;
  name: string;
  goal: string;
  startDate: string;
  endDate: string;
  status: SprintStatus;
}
