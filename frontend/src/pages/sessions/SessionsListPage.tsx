import { useMemo, useState } from 'react';
import { ArrowUpDown, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import {
  Badge,
  Button,
  Card,
  Dropdown,
  EmptyState,
  SearchInput,
  ToggleSwitch,
  type DropdownOption,
} from '../../components/ui';
import { DEMO_SESSIONS } from '../../data/sessions';

const BROWSER_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All browsers' },
  { value: 'Chrome 131', label: 'Chrome 131' },
  { value: 'Firefox 133', label: 'Firefox 133' },
  { value: 'Safari 18', label: 'Safari 18' },
];

export function SessionsListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [browserFilter, setBrowserFilter] = useState('all');
  const [errorsOnly, setErrorsOnly] = useState(false);
  const [sortByEvents, setSortByEvents] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return DEMO_SESSIONS.filter((ses) => {
      if (browserFilter !== 'all' && ses.browser !== browserFilter) return false;
      if (errorsOnly && !ses.hasError) return false;
      if (
        q &&
        !ses.id.toLowerCase().includes(q) &&
        !ses.pageUrl.toLowerCase().includes(q) &&
        !ses.anonymizedUser.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => (sortByEvents ? b.eventCount - a.eventCount : 0));
  }, [search, browserFilter, errorsOnly, sortByEvents]);

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Sessions' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl tracking-tight text-polar-night">Sessions</h1>
            <p className="mt-1 text-sm text-muted-grey">
              Anonymized browser sessions with privacy-safe event timelines.
            </p>
          </div>
          <Badge variant="warning">Demo Data</Badge>
        </div>

        <Card padding="sm" className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search session ID, user, or page URL..."
            className="w-full md:w-72"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Dropdown
              ariaLabel="Filter by browser"
              options={BROWSER_OPTIONS}
              value={browserFilter}
              onChange={setBrowserFilter}
            />
            <ToggleSwitch
              checked={errorsOnly}
              onChange={setErrorsOnly}
              label="Errors only"
            />
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowUpDown className="h-3.5 w-3.5" />}
              onClick={() => setSortByEvents((prev) => !prev)}
            >
              Sort: {sortByEvents ? 'Events' : 'Recent'}
            </Button>
          </div>
        </Card>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<PlayCircle className="h-6 w-6" />}
            title="No sessions match your filters"
            description="Try adjusting your browser or error-only filters."
          />
        ) : (
          <Card padding="none" className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-[#F1F5F9] text-xs uppercase tracking-wider text-[#475569]">
                <tr>
                  <th className="px-4 py-3 font-medium">Session ID</th>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 font-medium">Browser / OS</th>
                  <th className="px-4 py-3 font-medium">Page URL</th>
                  <th className="px-4 py-3 font-medium">Duration</th>
                  <th className="px-4 py-3 font-medium">Events</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((ses) => (
                  <tr
                    key={ses.id}
                    onClick={() => navigate(`/sessions/${ses.id}`)}
                    className="hover:bg-slate-blue/40 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-aurora-green whitespace-nowrap">
                      {ses.id}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-grey whitespace-nowrap">
                      {ses.anonymizedUser}
                    </td>
                    <td className="px-4 py-3 text-xs text-polar-night whitespace-nowrap">
                      {ses.browser} · {ses.os}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-polar-night whitespace-nowrap">
                      {ses.pageUrl}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-grey tabular-nums">
                      {ses.duration}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-polar-night tabular-nums">
                      {ses.eventCount}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={ses.hasError ? 'error' : 'success'}>
                        {ses.hasError ? 'Error' : 'Clean'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-grey whitespace-nowrap">
                      {ses.timestamp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
