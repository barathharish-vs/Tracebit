import { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SearchCode,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import { Badge, Button, Card } from '../../components/ui';
import { DEMO_SESSIONS } from '../../data/sessions';

export function SessionReplayPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const session = DEMO_SESSIONS.find((s) => s.id === (id ?? 'SES-84920'));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || !session) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= session.events.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [playing, session]);

  if (!session) {
    return (
      <AppShell breadcrumbs={[{ label: 'Sessions', to: '/sessions' }, { label: 'Not Found' }]}>
        <Card padding="lg" className="space-y-4 text-center">
          <h1 className="font-display text-xl text-polar-night">Session not found</h1>
          <Button variant="secondary" onClick={() => navigate('/sessions')}>
            Back to Sessions
          </Button>
        </Card>
      </AppShell>
    );
  }

  const activeEvent = session.events[currentIndex];
  const progressPct =
    session.events.length > 1
      ? Math.round((currentIndex / (session.events.length - 1)) * 100)
      : 100;

  return (
    <AppShell
      breadcrumbs={[
        { label: 'Sessions', to: '/sessions' },
        { label: session.id },
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <Card padding="lg" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl tracking-tight text-polar-night">{session.id}</h1>
              <Badge variant={session.hasError ? 'error' : 'success'}>
                {session.hasError ? 'Error Captured' : 'Clean Session'}
              </Badge>
              <Badge variant="warning">Guided Replay Demo</Badge>
            </div>
            <p className="text-xs text-muted-grey">
              {session.browser} · {session.os} · Duration {session.duration} · Page{' '}
              <span className="font-mono text-polar-night">{session.pageUrl}</span>
            </p>
          </div>

          {session.relatedInvestigationId ? (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<SearchCode className="h-3.5 w-3.5" />}
              onClick={() => navigate(`/investigations/${session.relatedInvestigationId}`)}
            >
              Open {session.relatedInvestigationId}
            </Button>
          ) : null}
        </Card>

        {/* Replay Controls */}
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<SkipBack className="h-3.5 w-3.5" />}
                disabled={currentIndex === 0}
                onClick={() => {
                  setPlaying(false);
                  setCurrentIndex((prev) => Math.max(0, prev - 1));
                }}
              >
                Prev
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                onClick={() => {
                  if (currentIndex >= session.events.length - 1) setCurrentIndex(0);
                  setPlaying((prev) => !prev);
                }}
              >
                {playing ? 'Pause' : 'Play'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<SkipForward className="h-3.5 w-3.5" />}
                disabled={currentIndex >= session.events.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setCurrentIndex((prev) => Math.min(session.events.length - 1, prev + 1));
                }}
              >
                Next
              </Button>
            </div>

            <span className="font-mono text-xs text-muted-grey tabular-nums">
              Event {currentIndex + 1} of {session.events.length}
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-blue">
            <div
              className="h-full bg-aurora-green transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </Card>

        {/* Timeline + Active Event Details */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="space-y-3">
            <h2 className="font-display text-base text-polar-night">Event Sequence</h2>
            <div className="space-y-2">
              {session.events.map((evt, idx) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setCurrentIndex(idx);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-md border p-3 text-left text-xs transition-colors cursor-pointer ${
                    idx === currentIndex
                      ? 'border-aurora-green bg-slate-blue text-polar-night'
                      : 'border-border bg-polar-night text-muted-grey hover:text-polar-night'
                  }`}
                >
                  <span className="truncate font-medium">{evt.title}</span>
                  <span className="font-mono shrink-0">{evt.timestamp}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-base text-polar-night">Event Details</h2>
            {activeEvent ? (
              <div className="space-y-3 text-xs">
                <div className="rounded-md border border-border bg-polar-night p-3 space-y-1">
                  <p className="text-sm font-medium text-polar-night">{activeEvent.title}</p>
                  <p className="font-mono text-muted-grey">{activeEvent.detail}</p>
                </div>
                {session.consoleErrors.length > 0 ? (
                  <div className="space-y-1.5">
                    <span className="font-medium text-error-red">Console Errors</span>
                    <pre className="overflow-x-auto rounded-md border border-border bg-polar-night p-3 font-mono text-[11px] text-frost-white">
                      <code>{session.consoleErrors[0].stack}</code>
                    </pre>
                  </div>
                ) : null}
                {session.networkFailures.length > 0 ? (
                  <div className="space-y-1.5">
                    <span className="font-medium text-warning-amber">Network Failures</span>
                    <div className="rounded-md border border-border bg-polar-night p-3 font-mono text-[11px] text-warning-amber">
                      {session.networkFailures[0].method} {session.networkFailures[0].url} · HTTP{' '}
                      {session.networkFailures[0].status} ({session.networkFailures[0].durationMs}ms)
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
