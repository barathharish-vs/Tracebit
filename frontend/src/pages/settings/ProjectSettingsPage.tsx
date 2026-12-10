import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, RefreshCw, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import {
  Button,
  Card,
  Dropdown,
  Input,
  Modal,
  ToggleSwitch,
  type DropdownOption,
} from '../../components/ui';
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

const RETENTION_OPTIONS: DropdownOption[] = [
  { value: '7d', label: '7 days' },
  { value: '30d', label: '30 days' },
  { value: '90d', label: '90 days' },
];

export function ProjectSettingsPage() {
  const navigate = useNavigate();
  const { project, resetOnboarding } = useOnboarding();

  const [name, setName] = useState(project?.name ?? 'Campus Booking Portal');
  const [websiteUrl, setWebsiteUrl] = useState(
    project?.websiteUrl ?? 'https://campus-portal.example.com'
  );
  const [platform, setPlatform] = useState<ProjectPlatform>(project?.platform ?? 'react');
  const [environment, setEnvironment] = useState<ProjectEnvironment>(
    project?.environment ?? 'production'
  );
  const [publicKey, setPublicKey] = useState('tb_pub_demo_placeholder_key');
  const [captureSessions, setCaptureSessions] = useState(true);
  const [captureErrors, setCaptureErrors] = useState(true);
  const [captureNetwork, setCaptureNetwork] = useState(true);
  const [retention, setRetention] = useState('30d');
  const [maskInputs, setMaskInputs] = useState(true);
  const [excludedPaths, setExcludedPaths] = useState('/auth/*, /admin/*');

  const [copiedId, setCopiedId] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmRegen, setConfirmRegen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const projectId = project?.id ?? 'proj_demo_001';

  const copyText = async (value: string, target: 'id' | 'key') => {
    try {
      await navigator.clipboard.writeText(value);
      if (target === 'id') {
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2000);
      } else {
        setCopiedKey(true);
        setTimeout(() => setCopiedKey(false), 2000);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleRegenKey = () => {
    setPublicKey(`tb_pub_demo_${Math.random().toString(36).slice(2, 10)}`);
    setConfirmRegen(false);
  };

  const handleDeleteProject = () => {
    resetOnboarding();
    setConfirmDelete(false);
    navigate('/overview');
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Settings' }, { label: 'Project Settings' }]}>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="font-display text-3xl tracking-tight text-polar-night">Project Settings</h1>
          <p className="mt-1 text-sm text-muted-grey">
            Configure general project metadata, SDK identifiers, data collection, and privacy rules.
          </p>
        </div>

        {saved ? (
          <div className="flex items-center gap-2 rounded-md border border-aurora-green/30 bg-aurora-green/10 px-4 py-2.5 text-xs text-aurora-green">
            <CheckCircle2 className="h-4 w-4" />
            <span>Project settings saved locally (demo).</span>
          </div>
        ) : null}

        {/* General */}
        <Card>
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="font-display text-base text-polar-night">General</h2>
            <Input
              label="Project name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Website URL"
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-polar-night">Platform</label>
                <Dropdown
                  ariaLabel="Platform"
                  options={PLATFORM_OPTIONS}
                  value={platform}
                  onChange={(v) => setPlatform(v as ProjectPlatform)}
                  className="w-full"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-polar-night">Environment</label>
                <Dropdown
                  ariaLabel="Environment"
                  options={ENVIRONMENT_OPTIONS}
                  value={environment}
                  onChange={(v) => setEnvironment(v as ProjectEnvironment)}
                  className="w-full"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm">
                Save Changes
              </Button>
            </div>
          </form>
        </Card>

        {/* Project Identification */}
        <Card className="space-y-4">
          <h2 className="font-display text-base text-polar-night">Project Identification</h2>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-polar-night px-3 py-2.5">
              <div>
                <span className="text-muted-grey">Project ID: </span>
                <span className="font-mono text-aurora-green">{projectId}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={copiedId ? <Check className="h-3.5 w-3.5 text-aurora-green" /> : <Copy className="h-3.5 w-3.5" />}
                onClick={() => copyText(projectId, 'id')}
              >
                {copiedId ? 'Copied' : 'Copy'}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-polar-night px-3 py-2.5">
              <div>
                <span className="text-muted-grey">Public Ingestion Key (Demo): </span>
                <span className="font-mono text-polar-night">{publicKey}</span>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={copiedKey ? <Check className="h-3.5 w-3.5 text-aurora-green" /> : <Copy className="h-3.5 w-3.5" />}
                  onClick={() => copyText(publicKey, 'key')}
                >
                  {copiedKey ? 'Copied' : 'Copy'}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                  onClick={() => setConfirmRegen(true)}
                >
                  Regenerate
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Data Collection */}
        <Card className="space-y-4">
          <h2 className="font-display text-base text-polar-night">Data Collection (Demo)</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-polar-night">Capture session events</span>
              <ToggleSwitch checked={captureSessions} onChange={setCaptureSessions} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-polar-night">Collect JavaScript errors</span>
              <ToggleSwitch checked={captureErrors} onChange={setCaptureErrors} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-polar-night">Collect network failures</span>
              <ToggleSwitch checked={captureNetwork} onChange={setCaptureNetwork} />
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-polar-night">Data retention</span>
              <Dropdown
                ariaLabel="Data retention"
                options={RETENTION_OPTIONS}
                value={retention}
                onChange={setRetention}
              />
            </div>
          </div>
        </Card>

        {/* Privacy */}
        <Card className="space-y-4">
          <h2 className="font-display text-base text-polar-night">Privacy</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-polar-night">Mask sensitive input values</span>
            <ToggleSwitch checked={maskInputs} onChange={setMaskInputs} />
          </div>
          <Input
            label="Exclude URL paths"
            value={excludedPaths}
            onChange={(e) => setExcludedPaths(e.target.value)}
            hint="Comma-separated path patterns."
          />
          <p className="rounded-md border border-border bg-polar-night p-3 text-xs text-muted-grey">
            Privacy notice: Passwords, authentication tokens, cookies, and sensitive form values must never be captured by the Tracebit SDK.
          </p>
        </Card>

        {/* Danger Zone */}
        <Card className="border-error-red/30 bg-[#FFF0F2] space-y-3">
          <div className="flex items-center gap-2 text-error-red">
            <ShieldAlert className="h-4 w-4" />
            <h2 className="font-display text-base">Danger Zone</h2>
          </div>
          <p className="text-xs text-muted-grey">
            Deleting this project removes its local onboarding configuration from your browser.
          </p>
          <Button variant="danger" size="sm" onClick={() => setConfirmDelete(true)}>
            Delete Project
          </Button>
        </Card>
      </div>

      <Modal
        open={confirmRegen}
        onClose={() => setConfirmRegen(false)}
        title="Regenerate Public Key"
        description="Replace the illustrative public ingestion key placeholder?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmRegen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleRegenKey}>
              Regenerate
            </Button>
          </>
        }
      >
        <p className="text-xs text-muted-grey">This only updates the local demo placeholder.</p>
      </Modal>

      <Modal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Delete Project"
        description="Are you sure you want to delete this project?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteProject}>
              Delete Project
            </Button>
          </>
        }
      >
        <p className="text-xs text-muted-grey">
          This clears the locally stored project and returns you to Overview.
        </p>
      </Modal>
    </AppShell>
  );
}
