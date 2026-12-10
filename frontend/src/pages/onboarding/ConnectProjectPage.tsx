import { ArrowLeft, CheckCircle2, Plug } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  ConnectionStatus,
  OnboardingLayout,
  SdkInstallationPanel,
} from '../../components/onboarding';
import { Badge, Button, Card, Divider } from '../../components/ui';
import { useOnboarding } from '../../context/OnboardingContext';

export function ConnectProjectPage() {
  const navigate = useNavigate();
  const { workspace, project, sdkConnected, setSdkConnected } = useOnboarding();

  if (!workspace || !project) {
    return (
      <OnboardingLayout currentStep={3}>
        <Card padding="lg" className="space-y-4 text-center">
          <h1 className="font-display text-xl text-polar-night">Project details missing</h1>
          <p className="text-sm text-muted-grey">
            Complete workspace and project setup before connecting the Tracebit SDK.
          </p>
          <div>
            <Button variant="primary" onClick={() => navigate('/onboarding/workspace')}>
              Start Onboarding
            </Button>
          </div>
        </Card>
      </OnboardingLayout>
    );
  }

  return (
    <OnboardingLayout currentStep={3}>
      <Card padding="lg" className="space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-aurora-green text-xs font-mono uppercase tracking-wider">
            <Plug className="h-4 w-4" />
            <span>Step 3 of 3</span>
          </div>
          <h1 className="font-display text-2xl text-polar-night">Connect Project &amp; SDK Setup</h1>
          <p className="text-sm text-muted-grey">
            Install the Tracebit Browser SDK to capture sessions, errors, and network failures.
          </p>
        </div>

        {/* Project Summary */}
        <div className="grid grid-cols-1 gap-3 rounded-md border border-border bg-slate-blue p-4 sm:grid-cols-2 text-xs">
          <div>
            <span className="text-muted-grey">Workspace:</span>{' '}
            <span className="font-medium text-polar-night">{workspace.name}</span>
          </div>
          <div>
            <span className="text-muted-grey">Project:</span>{' '}
            <span className="font-medium text-polar-night">{project.name}</span>
          </div>
          <div>
            <span className="text-muted-grey">Website URL:</span>{' '}
            <span className="font-mono text-polar-night">{project.websiteUrl}</span>
          </div>
          <div>
            <span className="text-muted-grey">Project ID:</span>{' '}
            <span className="font-mono text-aurora-green">{project.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-grey">Platform:</span>
            <Badge variant="neutral">{project.platform}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-grey">Environment:</span>
            <Badge variant="primary">{project.environment}</Badge>
          </div>
        </div>

        <Divider />

        <SdkInstallationPanel
          projectId={project.id}
          platform={project.platform}
          environment={project.environment}
        />

        <ConnectionStatus
          connected={sdkConnected}
          onTestConnection={() => setSdkConnected(true)}
        />

        <div className="flex items-center justify-between pt-2">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/onboarding/project')}
          >
            Back to Project
          </Button>
          <Button
            variant="primary"
            leftIcon={<CheckCircle2 className="h-4 w-4" />}
            onClick={() => navigate('/overview')}
          >
            Finish Setup
          </Button>
        </div>
      </Card>
    </OnboardingLayout>
  );
}
