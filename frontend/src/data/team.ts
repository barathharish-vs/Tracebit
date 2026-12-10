export type TeamRole = 'Owner' | 'Admin' | 'Developer' | 'Viewer';
export type MemberStatus = 'Active' | 'Invited';

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: TeamRole;
  status: MemberStatus;
  joinedAt: string;
}

export interface PendingInvite {
  id: string;
  email: string;
  role: TeamRole;
  sentAt: string;
}

export const DEMO_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'mem-1',
    name: 'Maya Lin',
    initials: 'ML',
    email: 'maya.lin@acme-eng.dev',
    role: 'Owner',
    status: 'Active',
    joinedAt: 'Oct 12, 2026',
  },
  {
    id: 'mem-2',
    name: 'Alex Rivera',
    initials: 'AR',
    email: 'alex.rivera@acme-eng.dev',
    role: 'Admin',
    status: 'Active',
    joinedAt: 'Oct 18, 2026',
  },
  {
    id: 'mem-3',
    name: 'Sam Patel',
    initials: 'SP',
    email: 'sam.patel@acme-eng.dev',
    role: 'Developer',
    status: 'Active',
    joinedAt: 'Nov 02, 2026',
  },
  {
    id: 'mem-4',
    name: 'Jordan Kim',
    initials: 'JK',
    email: 'jordan.kim@acme-eng.dev',
    role: 'Viewer',
    status: 'Active',
    joinedAt: 'Nov 19, 2026',
  },
];

export const DEMO_PENDING_INVITES: PendingInvite[] = [
  {
    id: 'inv-101',
    email: 'priya.nair@acme-eng.dev',
    role: 'Developer',
    sentAt: '2 days ago',
  },
];
