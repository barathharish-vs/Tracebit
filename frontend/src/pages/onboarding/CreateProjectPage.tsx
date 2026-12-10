import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, FolderGit2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { OnboardingLayout } from '../../components/onboarding';
import { Button, Card, Dropdown, Input, type DropdownOption } from '../../components/ui';
import {
  useOnboarding,
  type ProjectEnvironment,
  type ProjectPlatform,
} from '../../context/OnboardingContext';

const PLATFORM_OPTIONS: DropdownOption[] = [
  { value: 'react', label: 'React' },
  { value: 'nextjs', label: 'Next.js' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'javascript', label: 'Plain JavaScript' },
];

const ENVIRONMENT_OPTIONS: DropdownOption[] = [
  { value: 'development', label: 'Development' },
  { value: 'staging', label: 'Staging' },
  { value: 'production', label: 'Production' },
];

export function CreateProjectPage() {
  const navigate = useNavigate();
  const { workspace, project, saveProject } = useOnboarding();

  const [name, setName] = useState(project?.name ?? '');
  const [websiteUrl, setWebsiteUrl] = useState(project?.websiteUrl ?? '');
  const [platform, setPlatform] = useState<ProjectPlatform>(project?.platform ?? 'react');
  const [environment, setEnvironment] = useState<ProjectEnvironment>(
    project?.environment ?? 'development'
  );
  const [errors, setErrors] = useState<{ name?: string; websiteUrl?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; websiteUrl?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Project name must be at least 2 characters.';
    }
    if (!websiteUrl.trim() || !/^https?:\/\/.+/.test(websiteUrl.trim())) {
      nextErrors.websiteUrl = 'Enter a valid URL starting with http:// or https://';
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      saveProject({ name, websiteUrl, platform, environment });
      navigate('/onboarding/connect');
    }
  };

  if (!workspace) {
    return (
      <OnboardingLayout currentStep={2}>
        <Card padding="lg" className="space-y-4 text-center">
          <h1 className="font-display text-xl text-polar-night">Create a workspace first</h1>
          <p className="text-sm text-muted-grey">
            You need an active workspace before creating a project.
          </p>
          <div>
            <Button variant="primary" onClick={() => navigate('/onboarding/workspace')}>
              Go to Workspace Setup
            </Button>
          </div>
        </Card>
      </OnboardingLayout>
    );
  }

  return (
    <OnboardingLayout currentStep={2}>
      <Card padding="lg" className="space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-aurora-green text-xs font-mono uppercase tracking-wider">
            <FolderGit2 className="h-4 w-4" />
            <span>Step 2 of 3 · {workspace.name}</span>
          </div>
          <h1 className="font-display text-2xl text-polar-night">Create Project</h1>
          <p className="text-sm text-muted-grey">
            Register the web application you want to monitor and debug with Tracebit.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Project name"
            placeholder="e.g. Campus Booking Portal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            autoFocus
          />

          <Input
            label="Website URL"
            type="url"
            placeholder="https://app.example.com"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            error={errors.websiteUrl}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-polar-night">Platform</label>
              <Dropdown
                ariaLabel="Platform"
                options={PLATFORM_OPTIONS}
                value={platform}
                onChange={(val) => setPlatform(val as ProjectPlatform)}
                className="w-full"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-polar-night">Environment</label>
              <Dropdown
                ariaLabel="Environment"
                options={ENVIRONMENT_OPTIONS}
                value={environment}
                onChange={(val) => setEnvironment(val as ProjectEnvironment)}
                className="w-full"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="ghost"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              onClick={() => navigate('/onboarding/workspace')}
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Create Project
            </Button>
          </div>
        </form>
      </Card>
    </OnboardingLayout>
  );
}
