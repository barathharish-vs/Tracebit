import { useState, type FormEvent } from 'react';
import { CheckCircle2, MailCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthCard, AuthLayout, OTPInput } from '../../components/auth';
import { Button } from '../../components/ui';

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email ?? 'you@company.com';

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [resent, setResent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      setError('Please enter all 6 digits.');
      return;
    }
    setError(undefined);
    navigate('/overview');
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Verify your email"
        subtitle="Enter the 6-digit verification code we sent to your inbox."
        footer={
          <Link to="/login" className="font-medium text-aurora-green hover:underline">
            Back to sign in
          </Link>
        }
      >
        <div className="flex items-center gap-3 rounded-md border border-border bg-slate-blue p-3 text-xs">
          <MailCheck className="h-4 w-4 shrink-0 text-aurora-green" aria-hidden="true" />
          <span className="text-muted-grey">
            Code sent to <strong className="font-mono text-polar-night">{email}</strong>
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <OTPInput value={code} onChange={setCode} error={error} />

          <Button type="submit" variant="primary" className="w-full">
            Verify email
          </Button>
        </form>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-grey">
          <span>Didn&apos;t receive a code?</span>
          <button
            type="button"
            onClick={() => setResent(true)}
            className="font-medium text-aurora-green hover:underline cursor-pointer"
          >
            Resend code
          </button>
        </div>

        {resent ? (
          <div className="flex items-center justify-center gap-1.5 text-xs text-aurora-green">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Verification code resent.</span>
          </div>
        ) : null}
      </AuthCard>
    </AuthLayout>
  );
}
