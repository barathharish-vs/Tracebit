import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCheck,
  CheckCircle2,
  FlaskConical,
  MessageSquare,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import { Badge, Button, Card, EmptyState } from '../../components/ui';
import {
  DEMO_NOTIFICATIONS,
  type NotificationGroup,
  type NotificationItem,
  type NotificationType,
} from '../../data/notifications';

function NotificationIcon({ type }: { type: NotificationType }) {
  switch (type) {
    case 'critical_error':
      return <AlertCircle className="h-4 w-4 text-error-red" />;
    case 'assigned':
      return <UserCheck className="h-4 w-4 text-aurora-green" />;
    case 'comment':
      return <MessageSquare className="h-4 w-4 text-polar-night" />;
    case 'error_rate':
      return <TrendingUp className="h-4 w-4 text-warning-amber" />;
    case 'recipe':
      return <FlaskConical className="h-4 w-4 text-aurora-green" />;
    case 'resolved':
      return <CheckCircle2 className="h-4 w-4 text-aurora-green" />;
  }
}

const GROUPS: NotificationGroup[] = ['Today', 'Yesterday', 'Earlier'];

export function NotificationsPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<NotificationItem[]>(DEMO_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = items.filter((n) => !n.read).length;

  const filtered = useMemo(
    () => (filter === 'unread' ? items.filter((n) => !n.read) : items),
    [items, filter]
  );

  const markAsRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleItemClick = (item: NotificationItem) => {
    markAsRead(item.id);
    if (item.investigationId) {
      navigate(`/investigations/${item.investigationId}`);
    }
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Notifications' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-3xl tracking-tight text-polar-night">Notifications</h1>
              <Badge variant={unreadCount > 0 ? 'primary' : 'neutral'}>
                {unreadCount} unread
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-grey">
              Stay updated on critical errors, assignments, and reproduction recipes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={filter === 'all' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              variant={filter === 'unread' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setFilter('unread')}
            >
              Unread
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<CheckCheck className="h-3.5 w-3.5" />}
              onClick={markAllRead}
              disabled={unreadCount === 0}
            >
              Mark All as Read
            </Button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Bell className="h-6 w-6" />}
            title="You're all caught up"
            description="No unread notifications remain."
          />
        ) : (
          <div className="space-y-6">
            {GROUPS.map((group) => {
              const groupItems = filtered.filter((i) => i.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="space-y-2.5">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                    {group}
                  </h2>
                  <Card padding="none" className="divide-y divide-border">
                    {groupItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleItemClick(item)}
                        className={`flex items-start justify-between gap-4 p-4 transition-colors cursor-pointer ${
                          item.read
                            ? 'bg-surface-low hover:bg-slate-blue/30'
                            : 'bg-slate-blue/40 hover:bg-slate-blue/60'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-polar-night">
                            <NotificationIcon type={item.type} />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-medium text-polar-night">{item.title}</p>
                              {!item.read ? (
                                <span
                                  className="h-2 w-2 rounded-full bg-aurora-green"
                                  aria-label="Unread"
                                />
                              ) : null}
                            </div>
                            <p className="text-xs text-muted-grey">{item.description}</p>
                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-grey">
                              <span>{item.project}</span>
                              {item.investigationId ? (
                                <span className="font-mono text-aurora-green">
                                  {item.investigationId}
                                </span>
                              ) : null}
                              <span>· {item.timestamp}</span>
                            </div>
                          </div>
                        </div>

                        {!item.read ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(item.id);
                            }}
                          >
                            Mark read
                          </Button>
                        ) : null}
                      </div>
                    ))}
                  </Card>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
