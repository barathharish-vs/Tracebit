import { useState, type FormEvent } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { OnboardingLayout } from '../../components/onboarding';
import { Button, Card, Input } from '../../components/ui';
import { useOnboarding } from '../../context/OnboardingContext';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function CreateWorkspacePage() {
  const navigate = useNavigate();
  const { workspace, saveWorkspace } = useOnboarding();

  const [name, setName] = useState(workspace?.name ?? '');
  const [slug, setSlug] = useState(workspace?.slug ?? '');
  const [slugEdited, setSlugEdited] = useState(Boolean(workspace?.slug));
  const [error, setError] = useState<string | undefined>();

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugEdited) {
      setSlug(toSlug(value));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Workspace name must be at least 2 characters.');
      return;
    }
    const finalSlug = toSlug(slug || name);
    if (!finalSlug) {
      setError('Enter a valid workspace slug.');
      return;
    }
    setError(undefined);
    saveWorkspace(name, finalSlug);
    navigate('/onboarding/project');
  };

  return (
    <OnboardingLayout currentStep={1}>
      <Card padding="lg" className="space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-aurora-green text-xs font-mono uppercase tracking-wider">
            <Building2 className="h-4 w-4" />
            <span>Step 1 of 3</span>
          </div>
          <h1 className="font-display text-2xl text-polar-night">Welcome — Create Workspace</h1>
          <p className="text-sm text-muted-grey">
            A workspace groups your engineering team, projects, and debugging investigations in one place.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Workspace name"
            placeholder="e.g. Acme Engineering"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            error={error}
            autoFocus
          />

          <Input
            label="Workspace URL slug"
            placeholder="acme-engineering"
            value={slug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value);
            }}
            hint={`Preview: tracebit.dev/${toSlug(slug || name) || 'your-workspace'}`}
          />

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="ghost"
              onClick={() => navigate('/overview')}
            >
              Back to Overview
            </Button>
            <Button
              type="submit"
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Create Workspace
            </Button>
          </div>
        </form>
      </Card>
    </OnboardingLayout>
  );
}
