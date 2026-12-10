import { ArrowRight, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard, AuthLayout } from '../../components/auth';
import { Avatar, Badge, Button } from '../../components/ui';

export function AcceptInvitePage() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <AuthCard
        title="You're invited to Tracebit"
        subtitle="Join your engineering team's debugging workspace."
        footer={
          <span>
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-aurora-green hover:underline">
              Sign in to accept
            </Link>
          </span>
        }
      >
        <div className="rounded-md border border-border bg-slate-blue p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar initials="ML" name="Maya Lin" size="md" />
              <div>
                <p className="text-sm font-medium text-polar-night">Maya Lin</p>
                <p className="text-xs text-muted-grey">invited you to collaborate</p>
              </div>
            </div>
            <Badge variant="primary">Engineer</Badge>
          </div>

          <div className="flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-grey">
            <Users className="h-4 w-4 text-aurora-green shrink-0" />
            <span>
              Workspace: <strong className="text-polar-night">Acme Engineering</strong>
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            variant="primary"
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/register')}
          >
            Accept invitation
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => navigate('/overview')}
          >
            Decline
          </Button>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
