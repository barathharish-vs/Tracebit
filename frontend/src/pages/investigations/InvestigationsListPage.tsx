import { useMemo, useState } from 'react';
import { ArrowUpDown, SearchCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import {
  Badge,
  Button,
  Card,
  Dropdown,
  EmptyState,
  SearchInput,
  StatusBadge,
  type DropdownOption,
} from '../../components/ui';
import { useInvestigations } from '../../context/InvestigationContext';
import type { InvestigationStatus, Severity } from '../../types/tracebit';

const STATUS_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'open', label: 'Open' },
  { value: 'investigating', label: 'Investigating' },
  { value: 'resolved', label: 'Resolved' },
];

const SEVERITY_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All severities' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

function severityVariant(severity: Severity) {
  if (severity === 'critical') return 'error';
  if (severity === 'high') return 'warning';
  return 'neutral';
}

export function InvestigationsListPage() {
  const navigate = useNavigate();
  const { investigations } = useInvestigations();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'sessions' | 'id'>('id');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return investigations
      .filter((inv) => {
        if (statusFilter !== 'all' && inv.status !== (statusFilter as InvestigationStatus)) {
          return false;
        }
        if (severityFilter !== 'all' && inv.severity !== (severityFilter as Severity)) {
          return false;
        }
        if (
          q &&
          !inv.id.toLowerCase().includes(q) &&
          !inv.title.toLowerCase().includes(q) &&
          !inv.errorType.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) =>
        sortBy === 'sessions'
          ? b.affectedSessions - a.affectedSessions
          : a.id.localeCompare(b.id)
      );
  }, [investigations, search, statusFilter, severityFilter, sortBy]);

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Investigations' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl tracking-tight text-polar-night">Investigations</h1>
            <p className="mt-1 text-sm text-muted-grey">
              Triage grouped browser exceptions, network failures, and AI-assisted hypotheses.
            </p>
          </div>
          <Badge variant="warning">Demo Data</Badge>
        </div>

        {/* Filters */}
        <Card padding="sm" className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by ID, title, or error type..."
            className="w-full md:w-72"
          />
          <div className="flex flex-wrap items-center gap-2">
            <Dropdown
              ariaLabel="Filter by status"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={setStatusFilter}
            />
            <Dropdown
              ariaLabel="Filter by severity"
              options={SEVERITY_OPTIONS}
              value={severityFilter}
              onChange={setSeverityFilter}
            />
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowUpDown className="h-3.5 w-3.5" />}
              onClick={() => setSortBy((prev) => (prev === 'id' ? 'sessions' : 'id'))}
            >
              Sort: {sortBy === 'id' ? 'ID' : 'Sessions'}
            </Button>
          </div>
        </Card>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<SearchCode className="h-6 w-6" />}
            title="No investigations match your filters"
            description="Try clearing your search query or adjusting the status and severity filters."
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('all');
                  setSeverityFilter('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <Card padding="none" className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-frost-white/80 text-xs uppercase tracking-wider text-muted-grey">
                <tr>
                  <th className="px-4 py-3 font-semibold">ID</th>
                  <th className="px-4 py-3 font-semibold">Title &amp; Error Type</th>
                  <th className="px-4 py-3 font-semibold">Severity</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Sessions</th>
                  <th className="px-4 py-3 font-semibold">Last Seen</th>
                  <th className="px-4 py-3 font-semibold">Assignee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((inv) => (
                  <tr
                    key={inv.id}
                    onClick={() => navigate(`/investigations/${inv.id}`)}
                    className="hover:bg-frost-white/70 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-polar-night whitespace-nowrap">
                      {inv.id}
                    </td>
                    <td className="px-4 py-3.5 min-w-[220px]">
                      <p className="font-semibold text-polar-night">{inv.title}</p>
                      <p className="font-mono text-xs text-muted-grey">{inv.errorType}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={severityVariant(inv.severity)}>{inv.severity}</Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={inv.status} />
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-medium text-polar-night tabular-nums">
                      {inv.affectedSessions}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-grey whitespace-nowrap">
                      {inv.lastSeen}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-polar-night whitespace-nowrap">
                      {inv.assignee}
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
