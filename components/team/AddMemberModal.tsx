'use client';
import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { useStore } from '@/lib/store';
import { MemberStatus } from '@/lib/types';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#14b8a6', '#3b82f6', '#f97316', '#8b5cf6'];

interface Props { onClose: () => void }

export default function AddMemberModal({ onClose }: Props) {
  const addMember = useStore((s) => s.addMember);
  const [form, setForm] = useState({ name: '', role: '', email: '', currentFocus: '', status: 'available' as MemberStatus, avatarColor: COLORS[0] });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const initials = form.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.role) return;
    addMember({ ...form, avatar: initials || '??' });
    onClose();
  };

  return (
    <Modal title="Add team member" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
            <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Full name" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role *</label>
            <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.role} onChange={(e) => set('role', e.target.value)} placeholder="e.g. Frontend Engineer" required />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input type="email" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="name@team.dev" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Current focus</label>
          <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.currentFocus} onChange={(e) => set('currentFocus', e.target.value)} placeholder="What are they working on?" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" value={form.status} onChange={(e) => set('status', e.target.value)}>
              <option value="available">Available</option>
              <option value="busy">Busy</option>
              <option value="focus">Focus</option>
              <option value="ooo">OOO</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Avatar colour</label>
            <div className="flex gap-2 flex-wrap mt-1">
              {COLORS.map((c) => (
                <button key={c} type="button" onClick={() => set('avatarColor', c)}
                  className={`w-6 h-6 rounded-full transition-transform ${form.avatarColor === c ? 'scale-125 ring-2 ring-offset-1 ring-slate-400' : ''}`}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">Cancel</button>
          <button type="submit" className="px-4 py-2 text-sm rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition-colors font-medium">Add member</button>
        </div>
      </form>
    </Modal>
  );
}
