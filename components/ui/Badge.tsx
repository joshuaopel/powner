import { TaskPriority, TaskStatus, MemberStatus, FeedItemType } from '@/lib/types';

type BadgeVariant = TaskPriority | TaskStatus | MemberStatus | FeedItemType | string;

const variantStyles: Record<string, string> = {
  // Priority
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
  // Status
  backlog: 'bg-slate-100 text-slate-500',
  todo: 'bg-blue-100 text-blue-600',
  in_progress: 'bg-violet-100 text-violet-700',
  review: 'bg-amber-100 text-amber-700',
  done: 'bg-green-100 text-green-700',
  // Member status
  available: 'bg-green-100 text-green-700',
  busy: 'bg-orange-100 text-orange-700',
  focus: 'bg-violet-100 text-violet-700',
  ooo: 'bg-slate-100 text-slate-500',
  // Feed type
  update: 'bg-blue-100 text-blue-700',
  blocker: 'bg-red-100 text-red-700',
  win: 'bg-green-100 text-green-700',
  comment: 'bg-slate-100 text-slate-600',
  task_created: 'bg-indigo-100 text-indigo-700',
  task_moved: 'bg-cyan-100 text-cyan-700',
};

const labels: Record<string, string> = {
  in_progress: 'In Progress',
  task_created: 'Created',
  task_moved: 'Moved',
  ooo: 'OOO',
};

interface Props {
  variant: BadgeVariant;
  className?: string;
}

export default function Badge({ variant, className = '' }: Props) {
  const style = variantStyles[variant] ?? 'bg-slate-100 text-slate-600';
  const label = labels[variant] ?? variant.charAt(0).toUpperCase() + variant.slice(1).replace('_', ' ');
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${style} ${className}`}>
      {label}
    </span>
  );
}
