'use client';
import { useState } from 'react';
import { DndContext, DragEndEvent, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useStore } from '@/lib/store';
import KanbanColumn from '@/components/board/KanbanColumn';
import AddTaskModal from '@/components/board/AddTaskModal';
import { TaskStatus } from '@/lib/types';
import { Plus, ChevronDown } from 'lucide-react';

const COLUMNS: TaskStatus[] = ['backlog', 'todo', 'in_progress', 'review', 'done'];

export default function BoardPage() {
  const { tasks, sprints, moveTask } = useStore();
  const [addFor, setAddFor] = useState<TaskStatus | null>(null);
  const [sprintFilter, setSprintFilter] = useState<string>('all');

  const activeSprint = sprints.find((s) => s.status === 'active');
  const displaySprintId = sprintFilter === 'all' ? null : sprintFilter;

  const filteredTasks = displaySprintId
    ? tasks.filter((t) => t.sprintId === displaySprintId)
    : tasks;

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;
    const newStatus = over.id as TaskStatus;
    if (COLUMNS.includes(newStatus)) {
      moveTask(active.id as string, newStatus);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Board</h1>
          {activeSprint && <p className="text-slate-500 text-sm mt-0.5">{activeSprint.name} · {activeSprint.goal}</p>}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              className="appearance-none pl-3 pr-8 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 text-slate-600"
              value={sprintFilter}
              onChange={(e) => setSprintFilter(e.target.value)}
            >
              <option value="all">All sprints</option>
              {sprints.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
          <button
            onClick={() => setAddFor('backlog')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors shadow-sm"
          >
            <Plus size={16} /> Add task
          </button>
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
          {COLUMNS.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              tasks={filteredTasks.filter((t) => t.status === status)}
              onAddTask={(s) => setAddFor(s)}
            />
          ))}
        </div>
      </DndContext>

      {addFor && <AddTaskModal onClose={() => setAddFor(null)} defaultStatus={addFor} />}
    </div>
  );
}
