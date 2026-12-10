import { useState, type FormEvent } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard, AuthLayout, PasswordInput } from '../../components/auth';
import { Button, Input } from '../../components/ui';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Enter a valid work email address.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // Simulated UI navigation for Phase 3
      navigate('/overview');
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Sign in to Tracebit"
        subtitle="Enter your credentials to access your investigation workspace."
        footer={
          <span>
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-aurora-green hover:underline">
              Create account
            </Link>
          </span>
        }
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Work email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            leftElement={<Mail className="h-4 w-4" />}
            autoComplete="email"
          />

          <PasswordInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-muted-grey cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-border bg-polar-night text-aurora-green focus:ring-aurora-green/50"
              />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="font-medium text-aurora-green hover:underline">
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Sign in
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
