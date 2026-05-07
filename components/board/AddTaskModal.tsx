'use client';
import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { useStore } from '@/lib/store';
import { TaskPriority, TaskStatus } from '@/lib/types';

interface Props { onClose: () => void; defaultStatus?: TaskStatus }

export default function AddTaskModal({ onClose, defaultStatus = 'backlog' }: Props) {
  const { addTask, members, sprints, postFeedItem } = useStore();
  const activeSprint = sprints.find((s) => s.status === 'active');

  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium' as TaskPriority,
    status: defaultStatus,
    assigneeId: '' as string | null,
    sprintId: activeSprint?.id ?? null,
    tags: '',
  });

  const set = (k: string, v: string | null) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;
    addTask({
      ...form,
      assigneeId: form.assigneeId || null,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    });
    if (form.assigneeId) {
      postFeedItem({ type: 'task_created', content: `Created task: "${form.title}"`, authorId: form.assigneeId, taskId: null });
    }
    onClose();
  };

  return (
    <Modal title="Add task" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title *</label>
          <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Task title" required autoFocus />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none" rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Optional details…" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.priority} onChange={(e) => set('priority', e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.status} onChange={(e) => set('status', e.target.value)}>
              <option value="backlog">Backlog</option>
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="review">Review</option>
              <option value="done">Done</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Assignee</label>
          <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.assigneeId ?? ''} onChange={(e) => set('assigneeId', e.target.value || null)}>
            <option value="">Unassigned</option>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tags (comma separated)</label>
          <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="frontend, design, bug" />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">Cancel</button>
          <button type="submit" className="px-4 py-2 text-sm rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition-colors font-medium">Add task</button>
        </div>
      </form>
    </Modal>
  );
}
