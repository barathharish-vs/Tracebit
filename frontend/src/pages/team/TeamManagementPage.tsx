import { useMemo, useState, type FormEvent } from 'react';
import { MailPlus, Trash2, UserPlus, Users } from 'lucide-react';
import { AppShell } from '../../components/layout';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Dropdown,
  EmptyState,
  Input,
  Modal,
  SearchInput,
  type DropdownOption,
} from '../../components/ui';
import {
  DEMO_PENDING_INVITES,
  DEMO_TEAM_MEMBERS,
  type PendingInvite,
  type TeamMember,
  type TeamRole,
} from '../../data/team';

const ROLE_OPTIONS: DropdownOption[] = [
  { value: 'Owner', label: 'Owner' },
  { value: 'Admin', label: 'Admin' },
  { value: 'Developer', label: 'Developer' },
  { value: 'Viewer', label: 'Viewer' },
];

const ROLE_FILTER_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'All roles' },
  ...ROLE_OPTIONS,
];

export function TeamManagementPage() {
  const [members, setMembers] = useState<TeamMember[]>(DEMO_TEAM_MEMBERS);
  const [invites, setInvites] = useState<PendingInvite[]>(DEMO_PENDING_INVITES);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<TeamRole>('Developer');
  const [inviteError, setInviteError] = useState<string | undefined>();
  const [feedback, setFeedback] = useState<string | null>(null);

  const [memberToRemove, setMemberToRemove] = useState<TeamMember | null>(null);

  const filteredMembers = useMemo(() => {
    const q = search.toLowerCase().trim();
    return members.filter((m) => {
      if (roleFilter !== 'all' && m.role !== roleFilter) return false;
      if (q && !m.name.toLowerCase().includes(q) && !m.email.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [members, search, roleFilter]);

  const handleInviteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !inviteEmail.includes('@')) {
      setInviteError('Enter a valid email address.');
      return;
    }
    setInviteError(undefined);
    setInvites((prev) => [
      {
        id: `inv-${Date.now()}`,
        email: inviteEmail.trim(),
        role: inviteRole,
        sentAt: 'Just now',
      },
      ...prev,
    ]);
    setFeedback(`Simulated invitation sent to ${inviteEmail.trim()}.`);
    setInviteEmail('');
    setInviteOpen(false);
  };

  const handleRoleChange = (id: string, role: TeamRole) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
  };

  const confirmRemoveMember = () => {
    if (!memberToRemove) return;
    setMembers((prev) => prev.filter((m) => m.id !== memberToRemove.id));
    setFeedback(`Removed ${memberToRemove.name} from workspace (demo).`);
    setMemberToRemove(null);
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Team Management' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-3xl tracking-tight text-polar-night">Team Management</h1>
              <Badge variant="warning">Demo Data</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-grey">
              Manage workspace collaborators, roles, and pending invitations.
            </p>
          </div>
          <Button
            variant="primary"
            leftIcon={<UserPlus className="h-4 w-4" />}
            onClick={() => setInviteOpen(true)}
          >
            Invite Member
          </Button>
        </div>

        {feedback ? (
          <div className="rounded-md border border-aurora-green/30 bg-aurora-green/10 px-4 py-2.5 text-xs text-aurora-green">
            {feedback}
          </div>
        ) : null}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-grey">Total Members</p>
              <p className="mt-1 font-display text-2xl text-polar-night tabular-nums">
                {members.length}
              </p>
            </div>
            <Users className="h-5 w-5 text-aurora-green" />
          </Card>
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-grey">Pending Invitations</p>
              <p className="mt-1 font-display text-2xl text-polar-night tabular-nums">
                {invites.length}
              </p>
            </div>
            <MailPlus className="h-5 w-5 text-warning-amber" />
          </Card>
        </div>

        {/* Filters */}
        <Card padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search members by name or email..."
            className="w-full sm:w-72"
          />
          <Dropdown
            ariaLabel="Filter by role"
            options={ROLE_FILTER_OPTIONS}
            value={roleFilter}
            onChange={setRoleFilter}
          />
        </Card>

        {/* Members Table */}
        {filteredMembers.length === 0 ? (
          <EmptyState
            icon={<Users className="h-6 w-6" />}
            title="No members match your filters"
            description="Try adjusting your search or role filter."
          />
        ) : (
          <Card padding="none" className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-[#F1F5F9] text-xs uppercase tracking-wider text-[#475569]">
                <tr>
                  <th className="px-4 py-3 font-medium">Member</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-blue/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar initials={member.initials} name={member.name} size="sm" />
                        <div>
                          <p className="font-medium text-polar-night">{member.name}</p>
                          <p className="font-mono text-xs text-muted-grey">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Dropdown
                        ariaLabel={`Role for ${member.name}`}
                        options={ROLE_OPTIONS}
                        value={member.role}
                        onChange={(val) => handleRoleChange(member.id, val as TeamRole)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="success">{member.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-grey whitespace-nowrap">
                      {member.joinedAt}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        leftIcon={<Trash2 className="h-3.5 w-3.5 text-error-red" />}
                        onClick={() => setMemberToRemove(member)}
                        disabled={member.role === 'Owner'}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* Pending Invitations */}
        {invites.length > 0 ? (
          <Card className="space-y-3">
            <h2 className="font-display text-base text-polar-night">Pending Invitations</h2>
            <div className="space-y-2">
              {invites.map((inv) => (
                <div
                  key={inv.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-polar-night px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-mono text-polar-night">{inv.email}</p>
                    <p className="text-muted-grey">
                      Role: {inv.role} · Sent {inv.sentAt}
                    </p>
                  </div>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setInvites((prev) => prev.filter((i) => i.id !== inv.id))}
                  >
                    Cancel Invite
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        ) : null}
      </div>

      {/* Invite Member Modal */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Team Member"
        description="Send a simulated workspace invitation (demo only, no email is sent)."
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <Input
            label="Email address"
            type="email"
            placeholder="colleague@company.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            error={inviteError}
          />
          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-polar-night">Role</label>
            <Dropdown
              ariaLabel="Invitation role"
              options={ROLE_OPTIONS}
              value={inviteRole}
              onChange={(val) => setInviteRole(val as TeamRole)}
              className="w-full"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Send Invitation
            </Button>
          </div>
        </form>
      </Modal>

      {/* Remove Member Confirmation Modal */}
      <Modal
        open={Boolean(memberToRemove)}
        onClose={() => setMemberToRemove(null)}
        title="Remove Team Member"
        description={`Are you sure you want to remove ${memberToRemove?.name ?? ''} from this workspace?`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setMemberToRemove(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmRemoveMember}>
              Remove Member
            </Button>
          </>
        }
      >
        <p className="text-xs text-muted-grey">
          This only updates local demo state.
        </p>
      </Modal>
    </AppShell>
  );
}
