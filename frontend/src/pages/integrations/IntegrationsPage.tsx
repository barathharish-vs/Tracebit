import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  GitBranch,
  Layers,
  MessageSquare,
  Plug,
} from 'lucide-react';
import { AppShell } from '../../components/layout';
import {
  Badge,
  Button,
  Card,
  Dropdown,
  EmptyState,
  Modal,
  SearchInput,
  StatusBadge,
  type DropdownOption,
} from '../../components/ui';
import {
  DEMO_INTEGRATIONS,
  type IntegrationCategory,
  type IntegrationItem,
} from '../../data/integrations';

const CATEGORY_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All categories' },
  { value: 'Source Control', label: 'Source Control' },
  { value: 'Communication', label: 'Communication' },
  { value: 'Issue Tracking', label: 'Issue Tracking' },
  { value: 'Testing', label: 'Testing' },
];

function CategoryIcon({ category }: { category: IntegrationCategory }) {
  switch (category) {
    case 'Source Control':
      return <GitBranch className="h-5 w-5 text-aurora-green" />;
    case 'Communication':
      return <MessageSquare className="h-5 w-5 text-aurora-green" />;
    case 'Issue Tracking':
      return <Layers className="h-5 w-5 text-aurora-green" />;
    case 'Testing':
      return <FlaskConical className="h-5 w-5 text-aurora-green" />;
  }
}

export function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(DEMO_INTEGRATIONS);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [activeItem, setActiveItem] = useState<IntegrationItem | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return integrations.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [integrations, search, category]);

  const toggleConnection = (item: IntegrationItem) => {
    const nextConnected = !item.connected;
    setIntegrations((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, connected: nextConnected } : i))
    );
    setFeedback(
      nextConnected
        ? `Simulated connection enabled for ${item.name} (demo only, no live OAuth).`
        : `Disconnected ${item.name} (demo).`
    );
    setActiveItem(null);
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Integrations' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-3xl tracking-tight text-polar-night">Integrations</h1>
              <Badge variant="warning">Demo Connections</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-grey">
              Connect Tracebit with your source control, chat, issue tracking, and testing tools.
            </p>
          </div>
        </div>

        {feedback ? (
          <div className="flex items-center gap-2 rounded-md border border-aurora-green/30 bg-aurora-green/10 px-4 py-2.5 text-xs text-aurora-green">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        ) : null}

        <Card padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search integrations..."
            className="w-full sm:w-72"
          />
          <Dropdown
            ariaLabel="Filter by category"
            options={CATEGORY_OPTIONS}
            value={category}
            onChange={setCategory}
          />
        </Card>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Plug className="h-6 w-6" />}
            title="No integrations found"
            description="Try a different search term or category."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-slate-blue">
                        <CategoryIcon category={item.category} />
                      </div>
                      <div>
                        <h2 className="font-display text-base text-polar-night">{item.name}</h2>
                        <span className="text-[11px] text-muted-grey">{item.category}</span>
                      </div>
                    </div>
                    <StatusBadge
                      status={item.connected ? 'resolved' : 'disconnected'}
                      label={item.connected ? 'Connected' : 'Not Connected'}
                    />
                  </div>
                  <p className="text-xs text-muted-grey leading-relaxed">{item.description}</p>
                </div>

                <Button
                  variant={item.connected ? 'secondary' : 'primary'}
                  size="sm"
                  onClick={() => setActiveItem(item)}
                >
                  {item.connected ? 'Configure' : 'Connect'}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        title={activeItem ? `${activeItem.connected ? 'Configure' : 'Connect'} ${activeItem.name}` : ''}
        description="Frontend demonstration only — no real OAuth or external API calls are made."
        footer={
          activeItem ? (
            <>
              <Button variant="ghost" onClick={() => setActiveItem(null)}>
                Cancel
              </Button>
              <Button
                variant={activeItem.connected ? 'danger' : 'primary'}
                onClick={() => toggleConnection(activeItem)}
              >
                {activeItem.connected ? 'Disconnect' : 'Simulate Connection'}
              </Button>
            </>
          ) : null
        }
      >
        <p className="text-xs text-muted-grey">
          {activeItem?.connected
            ? `${activeItem.name} is currently marked as connected in local demo state.`
            : `Click "Simulate Connection" to preview the connected state for ${activeItem?.name ?? ''}.`}
        </p>
      </Modal>
    </AppShell>
  );
}
