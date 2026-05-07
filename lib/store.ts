import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TeamMember, Task, FeedItem, Sprint, TaskStatus, MemberStatus } from './types';
import { seedMembers, seedTasks, seedFeed, seedSprints } from './seed';

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

interface AppState {
  members: TeamMember[];
  tasks: Task[];
  feed: FeedItem[];
  sprints: Sprint[];

  // Members
  addMember: (m: Omit<TeamMember, 'id'>) => void;
  updateMember: (id: string, patch: Partial<TeamMember>) => void;
  removeMember: (id: string) => void;

  // Tasks
  addTask: (t: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  moveTask: (id: string, status: TaskStatus, authorId?: string) => void;
  removeTask: (id: string) => void;

  // Feed
  postFeedItem: (item: Omit<FeedItem, 'id' | 'createdAt'>) => void;

  // Sprints
  addSprint: (s: Omit<Sprint, 'id'>) => void;
  updateSprint: (id: string, patch: Partial<Sprint>) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      members: seedMembers,
      tasks: seedTasks,
      feed: seedFeed,
      sprints: seedSprints,

      addMember: (m) =>
        set((s) => ({ members: [...s.members, { ...m, id: uid() }] })),
      updateMember: (id, patch) =>
        set((s) => ({ members: s.members.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
      removeMember: (id) =>
        set((s) => ({ members: s.members.filter((m) => m.id !== id) })),

      addTask: (t) => {
        const now = new Date().toISOString();
        const task: Task = { ...t, id: uid(), createdAt: now, updatedAt: now };
        set((s) => ({ tasks: [...s.tasks, task] }));
      },
      updateTask: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t,
          ),
        })),
      moveTask: (id, status, authorId) =>
        set((s) => {
          const task = s.tasks.find((t) => t.id === id);
          if (!task) return s;
          const feedItem: FeedItem = {
            id: uid(),
            type: 'task_moved',
            content: `Moved "${task.title}" → ${status.replace('_', ' ')}`,
            authorId: authorId ?? s.members[0]?.id ?? '',
            taskId: id,
            createdAt: new Date().toISOString(),
          };
          return {
            tasks: s.tasks.map((t) =>
              t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t,
            ),
            feed: [feedItem, ...s.feed],
          };
        }),
      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      postFeedItem: (item) =>
        set((s) => ({
          feed: [{ ...item, id: uid(), createdAt: new Date().toISOString() }, ...s.feed],
        })),

      addSprint: (s) =>
        set((state) => ({ sprints: [...state.sprints, { ...s, id: uid() }] })),
      updateSprint: (id, patch) =>
        set((s) => ({ sprints: s.sprints.map((sp) => (sp.id === id ? { ...sp, ...patch } : sp)) })),
    }),
    { name: 'powner-store' },
  ),
);
