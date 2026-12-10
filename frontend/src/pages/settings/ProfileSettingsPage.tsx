import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PasswordInput } from '../../components/auth';
import { AppShell } from '../../components/layout';
import {
  Avatar,
  Button,
  Card,
  Dropdown,
  Input,
  Modal,
  type DropdownOption,
} from '../../components/ui';
import { useTheme, type ThemePreference } from '../../context/ThemeContext';

const THEME_OPTIONS: DropdownOption[] = [
  { value: 'light', label: 'Light (Frost White)' },
  { value: 'dark', label: 'Dark (Polar Night)' },
  { value: 'system', label: 'System' },
];

export function ProfileSettingsPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('Maya Lin');
  const [email, setEmail] = useState('maya.lin@acme-eng.dev');
  const [jobTitle, setJobTitle] = useState('Lead Developer');
  const [profileSaved, setProfileSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [passwordSaved, setPasswordSaved] = useState(false);

  const { theme, resolvedTheme, setTheme } = useTheme();
  const [confirmSignOut, setConfirmSignOut] = useState(false);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setPasswordError('Enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setPasswordError(undefined);
    setPasswordSaved(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSaved(false), 2500);
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Settings', to: '/settings/project' }, { label: 'Profile & Account' }]}>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="font-display text-3xl tracking-tight text-polar-night">Profile &amp; Account Settings</h1>
          <p className="mt-1 text-sm text-muted-grey">
            Manage your personal profile, password, and appearance preferences.
          </p>
        </div>

        {/* Profile Information */}
        <Card>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar initials="ML" name={fullName} size="lg" />
              <div>
                <h2 className="font-display text-base text-polar-night">Profile Information</h2>
                <p className="text-xs text-muted-grey">Demo account profile</p>
              </div>
            </div>

            {profileSaved ? (
              <div className="flex items-center gap-2 rounded-md border border-aurora-green/30 bg-aurora-green/10 px-3 py-2 text-xs text-aurora-green">
                <CheckCircle2 className="h-4 w-4" />
                <span>Profile updated locally.</span>
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Input
                label="Job title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm">
                Save Profile
              </Button>
            </div>
          </form>
        </Card>

        {/* Account Security */}
        <Card>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <h2 className="font-display text-base text-polar-night">Account Security</h2>

            {passwordSaved ? (
              <div className="flex items-center gap-2 rounded-md border border-aurora-green/30 bg-aurora-green/10 px-3 py-2 text-xs text-aurora-green">
                <CheckCircle2 className="h-4 w-4" />
                <span>Password validation passed (demo only).</span>
              </div>
            ) : null}

            <PasswordInput
              label="Current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PasswordInput
                label="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <PasswordInput
                label="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={passwordError}
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-grey">
              <Check
                className={`h-3.5 w-3.5 ${newPassword.length >= 8 ? 'text-aurora-green' : 'text-muted-grey'}`}
              />
              <span>Minimum 8 characters</span>
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="secondary" size="sm">
                Update Password
              </Button>
            </div>
          </form>
        </Card>

        {/* Appearance */}
        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base text-polar-night">Appearance</h2>
            <p className="text-xs text-muted-grey">
              Active theme: <span className="font-medium capitalize">{theme}</span>
              {theme === 'system' ? ` (${resolvedTheme})` : ''}. Changes apply immediately.
            </p>
          </div>
          <Dropdown
            ariaLabel="Theme"
            options={THEME_OPTIONS}
            value={theme}
            onChange={(val) => setTheme(val as ThemePreference)}
          />
        </Card>

        {/* Account */}
        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-xs text-muted-grey">
            <h2 className="font-display text-base text-polar-night">Account</h2>
            <p>
              Email: <span className="font-mono text-polar-night">{email}</span> · Created Oct 12, 2026
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            leftIcon={<LogOut className="h-3.5 w-3.5" />}
            onClick={() => setConfirmSignOut(true)}
          >
            Sign Out
          </Button>
        </Card>
      </div>

      <Modal
        open={confirmSignOut}
        onClose={() => setConfirmSignOut(false)}
        title="Sign Out"
        description="Return to the Tracebit sign-in screen?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmSignOut(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmSignOut(false);
                navigate('/login');
              }}
            >
              Sign Out
            </Button>
          </>
        }
      >
        <p className="text-xs text-muted-grey">This is a frontend demonstration navigation.</p>
      </Modal>
    </AppShell>
  );
}
