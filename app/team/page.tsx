'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import MemberCard from '@/components/team/MemberCard';
import AddMemberModal from '@/components/team/AddMemberModal';
import { UserPlus } from 'lucide-react';
import { MemberStatus } from '@/lib/types';

const statusOrder: MemberStatus[] = ['available', 'focus', 'busy', 'ooo'];

export default function TeamPage() {
  const members = useStore((s) => s.members);
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<MemberStatus | 'all'>('all');

  const filtered = filter === 'all' ? members : members.filter((m) => m.status === filter);
  const sorted = [...filtered].sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status));

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Team</h1>
          <p className="text-slate-500 text-sm mt-0.5">{members.length} members</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors shadow-sm"
        >
          <UserPlus size={16} /> Add member
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {(['all', 'available', 'busy', 'focus', 'ooo'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === s ? 'bg-violet-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            {s !== 'all' && (
              <span className="ml-1.5 text-xs opacity-70">
                {members.filter((m) => m.status === s).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((m) => <MemberCard key={m.id} member={m} />)}
        {sorted.length === 0 && (
          <p className="text-slate-400 text-sm col-span-3 py-8 text-center">No members match this filter.</p>
        )}
      </div>

      {showAdd && <AddMemberModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}
