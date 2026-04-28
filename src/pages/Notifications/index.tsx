import { useState } from 'react';
import { mockNotifications } from '@/data/mock-invoices';
import type { Notification } from '@/types/invoice';

/* ── Icon per notification type ── */
const typeConfig: Record<Notification['type'], { icon: string; bg: string; color: string }> = {
  rfq:      { icon: '📩', bg: 'bg-bg-1',        color: 'text-primary' },
  po:       { icon: '📋', bg: 'bg-[#e8f4ff]',   color: 'text-accent-blue' },
  invoice:  { icon: '🧾', bg: 'bg-[#fff3e0]',   color: 'text-[#e07b00]' },
  payment:  { icon: '💰', bg: 'bg-[#edfae9]',   color: 'text-success' },
  deadline: { icon: '⏰', bg: 'bg-[#fdeaea]',   color: 'text-error' },
};

function relativeTime(ts: string) {
  const diff = Date.now() - new Date(ts).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (days > 0)  return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0)  return `${mins}m ago`;
  return 'just now';
}

export default function NotificationsPage() {
  const [notes, setNotes] = useState(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notes.filter(n => !n.read).length;
  const filtered    = filter === 'unread' ? notes.filter(n => !n.read) : notes;

  function markRead(id: string) {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }

  function markAllRead() {
    setNotes(prev => prev.map(n => ({ ...n, read: true })));
  }

  return (
    <div className="p-8 max-w-[700px]">

      {/* ── Header ── */}
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-display font-bold text-primary-text">Notifications</h1>
            <p className="text-body text-secondary-text mt-1">
              Stay updated on RFQs, POs, invoices, and payments.
            </p>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead}
              className="text-caption font-medium text-primary hover:underline">
              Mark all read
            </button>
          )}
        </div>
      </header>

      {/* ── Filter Tabs ── */}
      <div className="flex items-center gap-1 border-b border-line-1 mb-5">
        {(['all', 'unread'] as const).map(tab => (
          <button key={tab} onClick={() => setFilter(tab)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-body font-medium border-b-2 -mb-px transition-colors capitalize
              ${filter === tab ? 'border-primary text-primary' : 'border-transparent text-secondary-text hover:text-primary-text'}`}>
            {tab === 'all' ? 'All' : 'Unread'}
            {tab === 'unread' && unreadCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-sm text-[11px] font-bold
                bg-primary text-white">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── List ── */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-14 h-14 rounded-lg bg-bg-1 flex items-center justify-center">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          </div>
          <p className="text-heading font-semibold text-primary-text">All caught up!</p>
          <p className="text-body text-secondary-text">No unread notifications.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {filtered.map(n => {
            const cfg = typeConfig[n.type];
            return (
              <li key={n.id}
                className={`flex items-start gap-4 p-4 rounded-lg border transition-colors cursor-pointer
                  ${!n.read
                    ? 'bg-bg-1 border-primary/15 hover:border-primary/30'
                    : 'bg-white border-line-1 hover:border-line-2 opacity-70'}`}
                onClick={() => markRead(n.id)}>

                {/* Icon */}
                <div className={`w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                  <span className="text-body">{cfg.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-body font-semibold ${n.read ? 'text-secondary-text' : 'text-primary-text'}`}>
                      {n.title}
                    </p>
                    <span className="text-caption text-secondary-text whitespace-nowrap flex-shrink-0">
                      {relativeTime(n.timestamp)}
                    </span>
                  </div>
                  <p className="text-body text-secondary-text mt-0.5 line-clamp-2">{n.message}</p>
                  {n.referenceId && (
                    <span className="inline-block mt-2 font-mono text-caption text-primary bg-bg-1 px-2 py-0.5 rounded-sm">
                      {n.referenceId}
                    </span>
                  )}
                </div>

                {/* Unread dot */}
                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
