import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard, AuthLayout, PasswordInput } from '../../components/auth';
import { Button } from '../../components/ui';

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [resetDone, setResetDone] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasMinLength || !hasNumber) {
      setError('Password must be at least 8 characters and include a number.');
      return;
    }
    if (!passwordsMatch) {
      setError('Passwords do not match.');
      return;
    }
    setError(undefined);
    setResetDone(true);
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Reset password"
        subtitle="Choose a strong new password for your Tracebit account."
        footer={
          <Link to="/login" className="font-medium text-aurora-green hover:underline">
            Back to sign in
          </Link>
        }
      >
        {resetDone ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 rounded-md border border-aurora-green/30 bg-aurora-green/10 p-4 text-sm text-aurora-green">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Your password has been updated.</span>
            </div>
            <Button variant="primary" className="w-full" onClick={() => navigate('/login')}>
              Continue to sign in
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <PasswordInput
              label="New password"
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />

            <PasswordInput
              label="Confirm new password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={error}
              autoComplete="new-password"
            />

            <ul className="space-y-1.5 rounded-md border border-border bg-polar-night p-3 text-xs">
              <li className={`flex items-center gap-2 ${hasMinLength ? 'text-aurora-green' : 'text-muted-grey'}`}>
                <Check className="h-3.5 w-3.5" />
                <span>At least 8 characters</span>
              </li>
              <li className={`flex items-center gap-2 ${hasNumber ? 'text-aurora-green' : 'text-muted-grey'}`}>
                <Check className="h-3.5 w-3.5" />
                <span>Contains at least one number</span>
              </li>
              <li className={`flex items-center gap-2 ${passwordsMatch ? 'text-aurora-green' : 'text-muted-grey'}`}>
                <Check className="h-3.5 w-3.5" />
                <span>Passwords match</span>
              </li>
            </ul>

            <Button type="submit" variant="primary" className="w-full">
              Reset password
            </Button>
          </form>
        )}
      </AuthCard>
    </AuthLayout>
  );
}
