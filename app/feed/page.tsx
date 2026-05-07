'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { formatDistanceToNow } from 'date-fns';
import { FeedItemType } from '@/lib/types';
import { Send, Filter } from 'lucide-react';

const feedIcons: Record<FeedItemType, string> = {
  update: '💬',
  blocker: '🚧',
  win: '🎉',
  comment: '💬',
  task_created: '✅',
  task_moved: '→',
};

const typeColors: Record<FeedItemType, string> = {
  update: 'border-l-blue-400',
  blocker: 'border-l-red-400',
  win: 'border-l-green-400',
  comment: 'border-l-slate-300',
  task_created: 'border-l-indigo-400',
  task_moved: 'border-l-cyan-400',
};

export default function FeedPage() {
  const { feed, members, tasks, postFeedItem } = useStore();
  const [typeFilter, setTypeFilter] = useState<FeedItemType | 'all'>('all');
  const [postType, setPostType] = useState<FeedItemType>('update');
  const [postContent, setPostContent] = useState('');
  const [postAuthor, setPostAuthor] = useState(members[0]?.id ?? '');
  const [postTask, setPostTask] = useState('');

  const filtered = typeFilter === 'all' ? feed : feed.filter((f) => f.type === typeFilter);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim() || !postAuthor) return;
    postFeedItem({
      type: postType,
      content: postContent.trim(),
      authorId: postAuthor,
      taskId: postTask || null,
    });
    setPostContent('');
    setPostTask('');
  };

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Team Feed</h1>
        <p className="text-slate-500 text-sm mt-0.5">Updates, blockers, and wins from your team</p>
      </div>

      {/* Post composer */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
        <form onSubmit={submit} className="space-y-3">
          <div className="flex gap-3 items-start">
            {members.find((m) => m.id === postAuthor) && (
              <Avatar member={members.find((m) => m.id === postAuthor)!} size="md" />
            )}
            <textarea
              className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
              rows={3}
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="Share an update, flag a blocker, or celebrate a win…"
              onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit(e as any); }}
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Type selector */}
            <div className="flex gap-1.5">
              {(['update', 'blocker', 'win', 'comment'] as FeedItemType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPostType(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${postType === t ? 'border-violet-400 bg-violet-50 text-violet-700' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                >
                  {feedIcons[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            <select
              className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400 bg-white"
              value={postAuthor}
              onChange={(e) => setPostAuthor(e.target.value)}
            >
              {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>

            <select
              className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400 bg-white"
              value={postTask}
              onChange={(e) => setPostTask(e.target.value)}
            >
              <option value="">No linked task</option>
              {tasks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>

            <button
              type="submit"
              disabled={!postContent.trim()}
              className="ml-auto inline-flex items-center gap-2 px-4 py-1.5 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={14} /> Post
            </button>
          </div>
        </form>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter size={14} className="text-slate-400" />
        {(['all', 'update', 'blocker', 'win', 'comment', 'task_moved'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${typeFilter === t ? 'bg-violet-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {t === 'all' ? 'All' : `${feedIcons[t as FeedItemType]} ${t.charAt(0).toUpperCase() + t.slice(1).replace('_', ' ')}`}
          </button>
        ))}
      </div>

      {/* Feed items */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const author = members.find((m) => m.id === item.authorId);
          const linkedTask = item.taskId ? tasks.find((t) => t.id === item.taskId) : null;
          return (
            <div key={item.id} className={`bg-white rounded-xl border border-slate-100 shadow-sm p-4 border-l-4 ${typeColors[item.type]}`}>
              <div className="flex items-start gap-3">
                {author && <Avatar member={author} size="sm" />}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-700">{author?.name}</span>
                    <Badge variant={item.type} />
                    <span className="text-xs text-slate-400 ml-auto">
                      {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700">
                    <span className="mr-1.5">{feedIcons[item.type]}</span>
                    {item.content}
                  </p>
                  {linkedTask && (
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded-lg text-xs text-slate-500 border border-slate-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                      {linkedTask.title}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-slate-400 text-sm text-center py-12">No feed items yet. Post something above!</p>
        )}
      </div>
    </div>
  );
}
