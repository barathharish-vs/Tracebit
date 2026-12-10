import { Construction } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/layout';
import { Card, EmptyState } from '../components/ui';

export interface PlaceholderPageProps {
  title: string;
  description: string;
  section?: string;
}

export function PlaceholderPage({ title, description, section = 'Workspace' }: PlaceholderPageProps) {
  const params = useParams();
  const displayTitle = params.id ? `${title} (${params.id})` : title;

  return (
    <AppShell breadcrumbs={[{ label: section }, { label: displayTitle }]}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl text-polar-night">{displayTitle}</h1>
          <p className="mt-1 text-sm text-muted-grey">{description}</p>
        </div>

        <Card padding="lg">
          <EmptyState
            icon={<Construction className="h-6 w-6" />}
            title={`${displayTitle} is ready for Phase 3+`}
            description="This route is wired into the Tracebit application shell and will be implemented in upcoming phases."
          />
        </Card>
      </div>
    </AppShell>
  );
}
