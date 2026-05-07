'use client';
import { useState } from 'react';
import { TeamMember, MemberStatus } from '@/lib/types';
import { useStore } from '@/lib/store';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { Mail, Pencil, Trash2, Check, X } from 'lucide-react';

interface Props { member: TeamMember }

const statusOptions: MemberStatus[] = ['available', 'busy', 'focus', 'ooo'];

export default function MemberCard({ member }: Props) {
  const { updateMember, removeMember } = useStore();
  const [editing, setEditing] = useState(false);
  const [focus, setFocus] = useState(member.currentFocus);
  const [status, setStatus] = useState<MemberStatus>(member.status);

  const save = () => {
    updateMember(member.id, { currentFocus: focus, status });
    setEditing(false);
  };

  const cancel = () => {
    setFocus(member.currentFocus);
    setStatus(member.status);
    setEditing(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar member={member} size="lg" />
          <div>
            <p className="font-semibold text-slate-800">{member.name}</p>
            <p className="text-sm text-slate-500">{member.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => setEditing(true)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
            <Pencil size={14} />
          </button>
          <button onClick={() => removeMember(member.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {editing ? (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Status</label>
            <div className="flex gap-1.5 flex-wrap">
              {statusOptions.map((s) => (
                <button key={s} type="button" onClick={() => setStatus(s)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${status === s ? 'border-violet-400 bg-violet-50 text-violet-700' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Current focus</label>
            <input
              className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') save(); if (e.key === 'Escape') cancel(); }}
              autoFocus
            />
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={cancel} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"><X size={15} /></button>
            <button onClick={save} className="p-1.5 rounded-lg hover:bg-green-50 text-slate-400 hover:text-green-600 transition-colors"><Check size={15} /></button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant={member.status} />
          </div>
          <p className="text-sm text-slate-600 leading-snug">{member.currentFocus || <span className="text-slate-400 italic">No focus set</span>}</p>
          {member.email && (
            <a href={`mailto:${member.email}`} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-violet-600 transition-colors">
              <Mail size={12} /> {member.email}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
