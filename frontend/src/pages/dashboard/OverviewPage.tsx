import { Activity, AlertCircle, ArrowRight, PlayCircle, SearchCode } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import { Badge, Button, Card, StatusBadge } from '../../components/ui';
import { useInvestigations } from '../../context/InvestigationContext';
import { useOnboarding } from '../../context/OnboardingContext';
import { DEMO_DASHBOARD } from '../../data/dashboard';
import { DEMO_SESSIONS } from '../../data/sessions';

export function OverviewPage() {
  const navigate = useNavigate();
  const { workspace, project } = useOnboarding();
  const { investigations } = useInvestigations();

  const activeCount = investigations.filter((i) => i.status !== 'resolved').length;
  const maxTrendErrors = Math.max(...DEMO_DASHBOARD.errorTrend.map((d) => d.errors));

  return (
    <AppShell
      breadcrumbs={[
        { label: workspace?.name ?? 'Workspace' },
        { label: project?.name ?? DEMO_DASHBOARD.projectName },
        { label: 'Overview' },
      ]}
    >
      <div className="space-y-8">
        {/* Editorial Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-3xl sm:text-4xl tracking-tight text-polar-night">
                Overview
              </h1>
              <Badge variant="warning">Demo Data</Badge>
            </div>
            <p className="mt-1.5 text-sm text-muted-grey">
              Illustrative telemetry for {project?.name ?? DEMO_DASHBOARD.projectName}. Connect a live SDK to stream real events.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/onboarding/workspace')}
          >
            {project ? 'SDK Setup' : 'Connect Project'}
          </Button>
        </div>

        {/* 4 Key Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="space-y-3 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs font-medium text-muted-grey">
              <span>Total Sessions</span>
              <PlayCircle className="h-4 w-4 text-polar-night" />
            </div>
            <p className="font-display text-4xl tracking-tight text-polar-night tabular-nums">
              {DEMO_DASHBOARD.totalSessions.toLocaleString()}
            </p>
            <p className="text-xs text-muted-grey">Last 7 days (illustrative)</p>
          </Card>

          <Card className="space-y-3 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs font-medium text-muted-grey">
              <span>Total Errors</span>
              <AlertCircle className="h-4 w-4 text-error-red" />
            </div>
            <p className="font-display text-4xl tracking-tight text-polar-night tabular-nums">
              {DEMO_DASHBOARD.totalErrors}
            </p>
            <p className="text-xs text-muted-grey">Across 3 grouped issues</p>
          </Card>

          <Card className="space-y-3 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs font-medium text-muted-grey">
              <span>Active Investigations</span>
              <SearchCode className="h-4 w-4 text-warning-amber" />
            </div>
            <p className="font-display text-4xl tracking-tight text-polar-night tabular-nums">
              {activeCount}
            </p>
            <p className="text-xs text-muted-grey">Open or investigating</p>
          </Card>

          <Card className="space-y-3 bg-polar-night border-slate-blue text-frost-white hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs font-medium text-[#94A3B8]">
              <span>Error Rate</span>
              <Activity className="h-4 w-4 text-aurora-green" />
            </div>
            <p className="font-display text-4xl tracking-tight text-aurora-green tabular-nums">
              {DEMO_DASHBOARD.errorRate}
            </p>
            <p className="text-xs text-[#94A3B8]">Sessions with ≥1 exception</p>
          </Card>
        </div>

        {/* Error Trend + Top Affected Pages */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-polar-night">Error Trend (7 Days)</h2>
              <span className="font-mono text-xs text-muted-grey">Illustrative</span>
            </div>
            <div className="flex h-48 items-end gap-3 pt-4">
              {DEMO_DASHBOARD.errorTrend.map((point) => {
                const heightPct = Math.max(12, Math.round((point.errors / maxTrendErrors) * 100));
                return (
                  <div key={point.day} className="flex flex-1 flex-col items-center gap-2">
                    <span className="font-mono text-[11px] font-medium text-muted-grey tabular-nums">
                      {point.errors}
                    </span>
                    <div className="flex w-full flex-1 items-end">
                      <div
                        className="w-full rounded-t-lg bg-polar-night hover:bg-aurora-green transition-colors duration-200"
                        style={{ height: `${heightPct}%` }}
                        title={`${point.day}: ${point.errors} errors`}
                      />
                    </div>
                    <span className="text-xs font-medium text-muted-grey">{point.day}</span>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-lg text-polar-night">Top Affected Pages</h2>
            <div className="space-y-3">
              {DEMO_DASHBOARD.topAffectedPages.map((page) => (
                <div
                  key={page.path}
                  className="flex items-center justify-between rounded-xl border border-border bg-frost-white/70 px-3.5 py-3 text-xs"
                >
                  <span className="font-mono font-medium text-polar-night truncate">{page.path}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono font-semibold text-error-red tabular-nums">
                      {page.errors} err
                    </span>
                    <span className="font-mono text-muted-grey tabular-nums">
                      {page.sessions} ses
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Investigations + Recent Sessions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-polar-night">Recent Investigations</h2>
              <Link to="/investigations" className="text-xs font-semibold text-polar-night hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-2.5">
              {investigations.map((inv) => (
                <Link
                  key={inv.id}
                  to={`/investigations/${inv.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-frost-white/60 p-3.5 hover:bg-white hover:border-polar-night/40 transition-all"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-polar-night bg-aurora-green/30 px-2 py-0.5 rounded-md">
                        {inv.id}
                      </span>
                      <span className="truncate text-sm font-semibold text-polar-night">
                        {inv.title}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-muted-grey">
                      {inv.errorMessage}
                    </p>
                  </div>
                  <StatusBadge status={inv.status} className="shrink-0" />
                </Link>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-polar-night">Recent Sessions</h2>
              <Link to="/sessions" className="text-xs font-semibold text-polar-night hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-2.5">
              {DEMO_SESSIONS.slice(0, 3).map((ses) => (
                <Link
                  key={ses.id}
                  to={`/sessions/${ses.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-frost-white/60 p-3.5 hover:bg-white hover:border-polar-night/40 transition-all"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-polar-night">{ses.id}</span>
                      <span className="font-mono text-xs text-muted-grey">{ses.pageUrl}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-grey">
                      {ses.browser} · {ses.os} · {ses.duration}
                    </p>
                  </div>
                  <Badge variant={ses.hasError ? 'error' : 'success'}>
                    {ses.hasError ? 'Error' : 'Clean'}
                  </Badge>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
