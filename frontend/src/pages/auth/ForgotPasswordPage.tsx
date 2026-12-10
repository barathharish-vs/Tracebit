import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuthCard, AuthLayout } from '../../components/auth';
import { Button, Input } from '../../components/ui';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError(undefined);
    setSubmitted(true);
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Forgot password"
        subtitle="We'll send a password reset link to your registered email."
        footer={
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 font-medium text-aurora-green hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to sign in</span>
          </Link>
        }
      >
        {submitted ? (
          <div className="space-y-4 rounded-md border border-aurora-green/30 bg-aurora-green/10 p-4 text-sm">
            <div className="flex items-center gap-2 font-medium text-aurora-green">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Reset link sent</span>
            </div>
            <p className="text-xs text-polar-night/90">
              If an account exists for <span className="font-mono">{email}</span>, you will receive a password reset link shortly.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSubmitted(false)}
            >
              Send to another email
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Work email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
              leftElement={<Mail className="h-4 w-4" />}
              autoComplete="email"
            />
            <Button type="submit" variant="primary" className="w-full">
              Send reset link
            </Button>
          </form>
        )}
      </AuthCard>
    </AuthLayout>
  );
}
