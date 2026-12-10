import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  FlaskConical,
  PlayCircle,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import {
  Badge,
  Button,
  Card,
  Divider,
  Dropdown,
  Input,
  StatusBadge,
  type DropdownOption,
} from '../../components/ui';
import { useInvestigations } from '../../context/InvestigationContext';
import type { InvestigationStatus } from '../../types/tracebit';

const STATUS_OPTIONS: DropdownOption[] = [
  { value: 'open', label: 'Open' },
  { value: 'investigating', label: 'Investigating' },
  { value: 'resolved', label: 'Resolved' },
];

const ASSIGNEE_OPTIONS: DropdownOption[] = [
  { value: 'Maya Lin', label: 'Maya Lin' },
  { value: 'Alex Rivera', label: 'Alex Rivera' },
  { value: 'Sam Patel', label: 'Sam Patel' },
  { value: 'Unassigned', label: 'Unassigned' },
];

type EvidenceTab = 'error' | 'network' | 'interactions' | 'environment';

export function InvestigationWorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getInvestigation, updateStatus, updateAssignee, addNote } = useInvestigations();

  const investigation = getInvestigation(id ?? 'INV-0001');
  const [activeTab, setActiveTab] = useState<EvidenceTab>('error');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [copiedError, setCopiedError] = useState(false);

  if (!investigation) {
    return (
      <AppShell breadcrumbs={[{ label: 'Investigations', to: '/investigations' }, { label: 'Not Found' }]}>
        <Card padding="lg" className="space-y-4 text-center">
          <h1 className="font-display text-xl text-polar-night">Investigation not found</h1>
          <Button variant="secondary" onClick={() => navigate('/investigations')}>
            Back to Investigations
          </Button>
        </Card>
      </AppShell>
    );
  }

  const handleCopyError = async () => {
    try {
      await navigator.clipboard.writeText(
        `${investigation.id}: ${investigation.title}\n${investigation.errorMessage}\nPage: ${investigation.pageUrl}`
      );
      setCopiedError(true);
      setTimeout(() => setCopiedError(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addNote(investigation.id, noteInput);
    setNoteInput('');
  };

  return (
    <AppShell
      breadcrumbs={[
        { label: 'Investigations', to: '/investigations' },
        { label: investigation.id },
      ]}
    >
      <div className="space-y-6">
        {/* Investigation Header */}
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-polar-night bg-aurora-green/30 px-2 py-0.5 rounded-md">
                  {investigation.id}
                </span>
                <Badge variant={investigation.severity === 'critical' ? 'error' : 'warning'}>
                  {investigation.severity}
                </Badge>
                <StatusBadge status={investigation.status} />
                <Badge variant="warning">Demo Data</Badge>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl tracking-tight text-polar-night">{investigation.title}</h1>
              <p className="font-mono text-xs text-error-red">{investigation.errorMessage}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Dropdown
                ariaLabel="Change status"
                options={STATUS_OPTIONS}
                value={investigation.status}
                onChange={(val) => updateStatus(investigation.id, val as InvestigationStatus)}
              />
              <Dropdown
                ariaLabel="Assign developer"
                options={ASSIGNEE_OPTIONS}
                value={investigation.assignee}
                onChange={(val) => updateAssignee(investigation.id, val)}
              />
            </div>
          </div>

          <Divider />

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-grey">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                Affected Sessions:{' '}
                <strong className="font-mono text-polar-night">{investigation.affectedSessions}</strong>
              </span>
              <span>
                First Seen: <strong className="text-polar-night">{investigation.firstSeen}</strong>
              </span>
              <span>
                Last Seen: <strong className="text-polar-night">{investigation.lastSeen}</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={copiedError ? <Check className="h-3.5 w-3.5 text-aurora-green" /> : <Copy className="h-3.5 w-3.5" />}
                onClick={handleCopyError}
              >
                {copiedError ? 'Copied' : 'Copy Error'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<PlayCircle className="h-3.5 w-3.5" />}
                onClick={() => navigate(`/sessions/${investigation.primarySessionId}`)}
              >
                Open Session {investigation.primarySessionId}
              </Button>
              {investigation.relatedRecipeId ? (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<FlaskConical className="h-3.5 w-3.5" />}
                  onClick={() => navigate('/recipes')}
                >
                  View Recipe
                </Button>
              ) : null}
            </div>
          </div>
        </Card>

        {/* Main Workspace Grid: Evidence Timeline + Panels + AI Hypotheses */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left 2 columns: Timeline + Evidence Panels */}
          <div className="space-y-6 lg:col-span-2">
            {/* Evidence Timeline */}
            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg text-polar-night">Evidence Timeline</h2>
                <span className="font-mono text-xs text-muted-grey">
                  {investigation.timeline.length} chronological events
                </span>
              </div>
              <div className="space-y-2">
                {investigation.timeline.map((evt, index) => {
                  const isSelected = selectedEventId === evt.id;
                  const dotColor =
                    evt.type === 'error'
                      ? 'bg-error-red'
                      : evt.type === 'network'
                        ? 'bg-warning-amber'
                        : 'bg-aurora-green';
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => setSelectedEventId(evt.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-polar-night bg-polar-night text-polar-night shadow-sm'
                          : 'border-border bg-frost-white/60 text-polar-night hover:bg-white'
                      }`}
                    >
                      <span className={`font-mono text-xs tabular-nums pt-0.5 ${isSelected ? 'text-aurora-green' : 'text-muted-grey'}`}>
                        {evt.timestamp}
                      </span>
                      <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${dotColor}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold">
                          {index + 1}. {evt.title}
                        </p>
                        <p className={`mt-0.5 font-mono text-xs break-all ${isSelected ? 'text-polar-night/80' : 'text-muted-grey'}`}>
                          {evt.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Evidence Panels */}
            <Card className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
                {(
                  [
                    ['error', 'JS Error'],
                    ['network', 'Network Failures'],
                    ['interactions', 'Interactions'],
                    ['environment', 'Environment'],
                  ] as const
                ).map(([tabKey, label]) => (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => setActiveTab(tabKey)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === tabKey
                        ? 'bg-slate-blue text-aurora-green'
                        : 'text-muted-grey hover:text-polar-night'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {activeTab === 'error' ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-error-red font-mono">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>{investigation.errorType}</span>
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-slate-blue bg-polar-night p-4 font-mono text-xs text-frost-white">
                    <code>{investigation.errorMessage}</code>
                  </pre>
                </div>
              ) : null}

              {activeTab === 'network' ? (
                <div className="space-y-2 text-xs">
                  {investigation.timeline
                    .filter((e) => e.type === 'network')
                    .map((net) => (
                      <div
                        key={net.id}
                        className="flex items-center justify-between rounded-md border border-border bg-polar-night p-3 font-mono"
                      >
                        <span className="text-warning-amber">{net.detail}</span>
                        <span className="text-muted-grey">{net.durationMs}ms</span>
                      </div>
                    ))}
                </div>
              ) : null}

              {activeTab === 'interactions' ? (
                <div className="space-y-2 text-xs">
                  {investigation.timeline
                    .filter((e) => e.type === 'interaction' || e.type === 'navigation')
                    .map((act) => (
                      <div
                        key={act.id}
                        className="rounded-md border border-border bg-polar-night p-3"
                      >
                        <p className="font-medium text-polar-night">{act.title}</p>
                        <p className="font-mono text-muted-grey mt-0.5">{act.detail}</p>
                      </div>
                    ))}
                </div>
              ) : null}

              {activeTab === 'environment' ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-md border border-border bg-polar-night p-3">
                    <span className="text-muted-grey">Page URL:</span>{' '}
                    <span className="font-mono text-polar-night">{investigation.pageUrl}</span>
                  </div>
                  <div className="rounded-md border border-border bg-polar-night p-3">
                    <span className="text-muted-grey">Browser:</span>{' '}
                    <span className="text-polar-night">{investigation.browser}</span>
                  </div>
                  <div className="rounded-md border border-border bg-polar-night p-3">
                    <span className="text-muted-grey">OS:</span>{' '}
                    <span className="text-polar-night">{investigation.os}</span>
                  </div>
                  <div className="rounded-md border border-border bg-polar-night p-3">
                    <span className="text-muted-grey">Primary Session:</span>{' '}
                    <span className="font-mono text-aurora-green">{investigation.primarySessionId}</span>
                  </div>
                </div>
              ) : null}
            </Card>
          </div>

          {/* Right column: AI Hypotheses + Notes */}
          <div className="space-y-6">
            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-aurora-green" />
                  <h2 className="font-display text-base text-polar-night">
                    AI Debugging Hypotheses
                  </h2>
                </div>
              </div>
              <p className="text-xs text-muted-grey">
                AI-generated hypotheses derived from illustrative evidence. Verify before applying fixes.
              </p>

              {investigation.hypotheses.length === 0 ? (
                <p className="text-xs text-muted-grey italic">
                  No hypotheses generated for this investigation yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {investigation.hypotheses.map((hyp) => (
                    <div
                      key={hyp.id}
                      className="rounded-md border border-border bg-polar-night p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-polar-night">{hyp.title}</span>
                        <Badge variant="primary">{hyp.confidence}</Badge>
                      </div>
                      <p className="text-xs text-muted-grey leading-relaxed">{hyp.summary}</p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[11px] text-muted-grey">Evidence:</span>
                        {hyp.supportingEvidenceIds.map((eid) => (
                          <button
                            key={eid}
                            type="button"
                            onClick={() => setSelectedEventId(eid)}
                            className="rounded border border-border bg-slate-blue px-1.5 py-0.5 font-mono text-[11px] text-aurora-green hover:border-aurora-green cursor-pointer"
                          >
                            {eid}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Investigation Notes */}
            <Card className="space-y-4">
              <h2 className="font-display text-base text-polar-night">Investigation Notes</h2>
              <div className="space-y-2.5">
                {investigation.notes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-md border border-border bg-polar-night p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-muted-grey">
                      <span className="font-medium text-polar-night">{note.author}</span>
                      <span>{note.timestamp}</span>
                    </div>
                    <p className="text-polar-night/90">{note.content}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddNote} className="space-y-2">
                <Input
                  placeholder="Add an investigation note..."
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                />
                <Button type="submit" variant="secondary" size="sm" className="w-full">
                  Add Note
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
