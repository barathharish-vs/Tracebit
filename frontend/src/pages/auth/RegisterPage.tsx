import { useState, type FormEvent } from 'react';
import { ArrowRight, Mail, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard, AuthLayout, PasswordInput } from '../../components/auth';
import { Button, Input } from '../../components/ui';

export function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!email.trim() || !email.includes('@')) nextErrors.email = 'Enter a valid work email.';
    if (password.length < 8) nextErrors.password = 'Password must be at least 8 characters.';
    if (confirmPassword !== password) nextErrors.confirmPassword = 'Passwords do not match.';
    if (!acceptedTerms) nextErrors.terms = 'You must accept the terms to continue.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      navigate('/verify-email', { state: { email } });
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Create your account"
        subtitle="Start capturing browser sessions and debugging faster."
        footer={
          <span>
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-aurora-green hover:underline">
              Sign in
            </Link>
          </span>
        }
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Full name"
            type="text"
            placeholder="Maya Lin"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            leftElement={<User className="h-4 w-4" />}
            autoComplete="name"
          />

          <Input
            label="Work email"
            type="email"
            placeholder="maya@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            leftElement={<Mail className="h-4 w-4" />}
            autoComplete="email"
          />

          <PasswordInput
            label="Password"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="new-password"
          />

          <PasswordInput
            label="Confirm password"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
            autoComplete="new-password"
          />

          <div className="space-y-1">
            <label className="inline-flex items-start gap-2 text-xs text-muted-grey cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border bg-polar-night text-aurora-green focus:ring-aurora-green/50"
              />
              <span>
                I agree to the Tracebit Terms of Service and Privacy Policy.
              </span>
            </label>
            {errors.terms ? <p className="text-xs text-error-red">{errors.terms}</p> : null}
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Create account
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
