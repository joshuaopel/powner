'use client';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '@/lib/types';
import { useStore } from '@/lib/store';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { Trash2 } from 'lucide-react';

interface Props { task: Task }

const priorityDot: Record<string, string> = {
  low: 'bg-slate-300',
  medium: 'bg-yellow-400',
  high: 'bg-orange-400',
  critical: 'bg-red-500',
};

export default function TaskCard({ task }: Props) {
  const { members, removeTask } = useStore();
  const assignee = members.find((m) => m.id === task.assigneeId);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-lg border border-slate-100 shadow-sm p-3.5 cursor-grab active:cursor-grabbing group hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium text-slate-700 leading-snug flex-1">{task.title}</p>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => removeTask(task.id)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all shrink-0"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {task.description && (
        <p className="text-xs text-slate-400 mb-2 line-clamp-2">{task.description}</p>
      )}

      <div className="flex flex-wrap gap-1 mb-2">
        {task.tags.map((tag) => (
          <span key={tag} className="px-1.5 py-0.5 rounded text-xs bg-slate-100 text-slate-500">{tag}</span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${priorityDot[task.priority]}`} title={task.priority} />
          <Badge variant={task.priority} />
        </div>
        {assignee && <Avatar member={assignee} size="sm" />}
      </div>
    </div>
  );
}
