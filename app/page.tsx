'use client';
import { useStore } from '@/lib/store';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { Users, CheckSquare, AlertCircle, TrendingUp, ArrowRight } from 'lucide-react';

const feedIcons: Record<string, string> = {
  update: '💬',
  blocker: '🚧',
  win: '🎉',
  comment: '💬',
  task_created: '✅',
  task_moved: '→',
};

export default function DashboardPage() {
  const { members, tasks, feed, sprints } = useStore();

  const activeSprint = sprints.find((s) => s.status === 'active');
  const sprintTasks = activeSprint ? tasks.filter((t) => t.sprintId === activeSprint.id) : [];
  const doneTasks = sprintTasks.filter((t) => t.status === 'done');
  const blockers = feed.filter((f) => f.type === 'blocker').slice(0, 3);
  const progress = sprintTasks.length ? Math.round((doneTasks.length / sprintTasks.length) * 100) : 0;

  const stats = [
    { label: 'Team members', value: members.length, icon: Users, color: 'bg-violet-50 text-violet-600' },
    { label: 'Sprint tasks', value: sprintTasks.length, icon: CheckSquare, color: 'bg-blue-50 text-blue-600' },
    { label: 'Blockers', value: blockers.length, icon: AlertCircle, color: 'bg-red-50 text-red-600' },
    { label: 'Sprint progress', value: `${progress}%`, icon: TrendingUp, color: 'bg-green-50 text-green-600' },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        {activeSprint && (
          <p className="text-slate-500 mt-0.5 text-sm">
            {activeSprint.name} · {activeSprint.goal}
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${color} mb-3`}>
              <Icon size={20} />
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sprint progress */}
        {activeSprint && (
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-700">{activeSprint.name}</h2>
              <Link href="/board" className="text-xs text-violet-600 hover:underline flex items-center gap-1">
                Board <ArrowRight size={12} />
              </Link>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
              <div
                className="bg-violet-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="space-y-2">
              {(['todo', 'in_progress', 'review', 'done'] as const).map((status) => {
                const count = sprintTasks.filter((t) => t.status === status).length;
                return (
                  <div key={status} className="flex items-center justify-between text-sm">
                    <Badge variant={status} />
                    <span className="font-medium text-slate-600">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Team availability */}
        <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-700">Team</h2>
            <Link href="/team" className="text-xs text-violet-600 hover:underline flex items-center gap-1">
              All members <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {members.map((m) => (
              <div key={m.id} className="flex items-center gap-3">
                <Avatar member={m} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 truncate">{m.name}</p>
                  <p className="text-xs text-slate-400 truncate">{m.currentFocus}</p>
                </div>
                <Badge variant={m.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent feed */}
      <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-700">Recent activity</h2>
          <Link href="/feed" className="text-xs text-violet-600 hover:underline flex items-center gap-1">
            Full feed <ArrowRight size={12} />
          </Link>
        </div>
        <div className="space-y-3">
          {feed.slice(0, 5).map((item) => {
            const author = members.find((m) => m.id === item.authorId);
            return (
              <div key={item.id} className="flex items-start gap-3">
                {author && <Avatar member={author} size="sm" />}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700">
                    <span className="mr-1">{feedIcons[item.type]}</span>
                    {item.content}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {author?.name} · {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                  </p>
                </div>
                <Badge variant={item.type} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
