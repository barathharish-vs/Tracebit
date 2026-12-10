import { useMemo, useState } from 'react';
import { AlertCircle, ArrowUpDown } from 'lucide-react';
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
import { DEMO_ERRORS } from '../../data/errors';

const SEVERITY_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All severities' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
];

const TYPE_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All types' },
  { value: 'TypeError', label: 'TypeError' },
  { value: 'StateError', label: 'StateError' },
  { value: 'NetworkError', label: 'NetworkError' },
];

export function ErrorsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortDesc, setSortDesc] = useState(true);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return DEMO_ERRORS.filter((err) => {
      if (severityFilter !== 'all' && err.severity !== severityFilter) return false;
      if (typeFilter !== 'all' && err.errorType !== typeFilter) return false;
      if (q && !err.title.toLowerCase().includes(q) && !err.errorType.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => (sortDesc ? b.occurrences - a.occurrences : a.occurrences - b.occurrences));
  }, [search, severityFilter, typeFilter, sortDesc]);

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Errors' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl tracking-tight text-polar-night">Errors</h1>
            <p className="mt-1 text-sm text-muted-grey">
              Grouped JavaScript exceptions and network failures captured across sessions.
            </p>
          </div>
          <Badge variant="warning">Demo Data</Badge>
        </div>

        <Card padding="sm" className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search error message or type..."
            className="w-full md:w-72"
          />
          <div className="flex flex-wrap items-center gap-2">
            <Dropdown
              ariaLabel="Filter by severity"
              options={SEVERITY_OPTIONS}
              value={severityFilter}
              onChange={setSeverityFilter}
            />
            <Dropdown
              ariaLabel="Filter by error type"
              options={TYPE_OPTIONS}
              value={typeFilter}
              onChange={setTypeFilter}
            />
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowUpDown className="h-3.5 w-3.5" />}
              onClick={() => setSortDesc((prev) => !prev)}
            >
              Occurrences {sortDesc ? '↓' : '↑'}
            </Button>
          </div>
        </Card>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<AlertCircle className="h-6 w-6" />}
            title="No errors match your filters"
            description="Adjust your search or filter criteria."
          />
        ) : (
          <Card padding="none" className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-[#F1F5F9] text-xs uppercase tracking-wider text-[#475569]">
                <tr>
                  <th className="px-4 py-3 font-medium">Error</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Severity</th>
                  <th className="px-4 py-3 font-medium">Occurrences</th>
                  <th className="px-4 py-3 font-medium">Sessions</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((err) => (
                  <tr
                    key={err.id}
                    onClick={() => navigate(`/investigations/${err.investigationId}`)}
                    className="hover:bg-slate-blue/40 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-polar-night min-w-[240px]">
                      {err.title}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-grey">
                      {err.errorType}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={err.severity === 'critical' ? 'error' : 'warning'}>
                        {err.severity}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-polar-night tabular-nums">
                      {err.occurrences}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-polar-night tabular-nums">
                      {err.affectedSessions}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={err.status} />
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
