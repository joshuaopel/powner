'use client';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task, TaskStatus } from '@/lib/types';
import TaskCard from './TaskCard';
import Badge from '@/components/ui/Badge';
import { Plus } from 'lucide-react';

interface Props {
  status: TaskStatus;
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
}

export default function KanbanColumn({ status, tasks, onAddTask }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex flex-col min-w-[240px] w-64 shrink-0">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <Badge variant={status} />
          <span className="text-xs font-medium text-slate-500 bg-slate-100 rounded-full px-2 py-0.5">{tasks.length}</span>
        </div>
        <button
          onClick={() => onAddTask(status)}
          className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <Plus size={15} />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className={`flex-1 min-h-[120px] rounded-xl p-2 space-y-2 transition-colors ${isOver ? 'bg-violet-50 ring-2 ring-violet-200' : 'bg-slate-100/60'}`}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
        </SortableContext>
        {tasks.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-6">Drop here</p>
        )}
      </div>
    </div>
  );
}
