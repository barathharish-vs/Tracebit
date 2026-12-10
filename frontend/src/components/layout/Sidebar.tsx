import {
  AlertCircle,
  Bell,
  BookOpen,
  FlaskConical,
  HelpCircle,
  LayoutDashboard,
  PlayCircle,
  Plug,
  SearchCode,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { Avatar, Divider } from '../ui';
import { ProjectSelector } from './ProjectSelector';
import { WorkspaceSelector } from './WorkspaceSelector';

interface NavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
}

const MAIN_NAV: NavItem[] = [
  { label: 'Overview', to: '/overview', icon: LayoutDashboard },
  { label: 'Investigations', to: '/investigations', icon: SearchCode },
  { label: 'Sessions', to: '/sessions', icon: PlayCircle },
  { label: 'Errors', to: '/errors', icon: AlertCircle },
  { label: 'Reproduction Recipes', to: '/recipes', icon: FlaskConical },
];

const WORKSPACE_NAV: NavItem[] = [
  { label: 'Team', to: '/team', icon: Users },
  { label: 'Integrations', to: '/integrations', icon: Plug },
  { label: 'Notifications', to: '/notifications', icon: Bell },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function TracebitLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="#0B1426" />
      <path d="M8 9H20M14 9V20M10 15H18" stroke="#3DF5A6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="15" r="2" fill="#3DF5A6" />
    </svg>
  );
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 ${
      isActive
        ? 'bg-polar-night text-aurora-green shadow-xs'
        : 'text-muted-grey hover:bg-frost-white hover:text-polar-night'
    }`;

  const sidebarContent = (
    <div className="flex h-full w-64 flex-col justify-between bg-white/95 backdrop-blur-xs border-r border-border">
      {/* Top Branding + Selectors + Navigation */}
      <div className="flex flex-col gap-4 p-4 overflow-y-auto">
        <div className="flex items-center justify-between">
          <Link
            to="/overview"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 px-1 py-0.5"
          >
            <TracebitLogo />
            <span className="font-display text-lg tracking-tight text-polar-night">Tracebit</span>
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
            className="rounded-lg p-1 text-muted-grey hover:bg-frost-white hover:text-polar-night lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <WorkspaceSelector />
          <ProjectSelector />
        </div>

        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {MAIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={navLinkClass}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <Divider />

        <nav aria-label="Workspace navigation" className="flex flex-col gap-1">
          {WORKSPACE_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={navLinkClass}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="flex flex-col gap-1 border-t border-border p-4">
        <Link
          to="/integrations"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs font-medium text-muted-grey hover:bg-frost-white hover:text-polar-night transition-colors"
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Documentation</span>
        </Link>
        <Link
          to="/settings"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs font-medium text-muted-grey hover:bg-frost-white hover:text-polar-night transition-colors"
        >
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Help &amp; Support</span>
        </Link>

        <Link
          to="/settings/profile"
          onClick={onCloseMobile}
          className="mt-2 flex items-center gap-2.5 rounded-xl border border-border bg-frost-white/70 px-3 py-2 hover:bg-frost-white transition-colors"
        >
          <Avatar initials="ML" name="Maya Lin" size="sm" />
          <div className="flex flex-col min-w-0">
            <span className="truncate text-xs font-semibold text-polar-night">Maya Lin</span>
            <span className="truncate text-[11px] text-muted-grey">Lead Developer</span>
          </div>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:shrink-0 lg:min-h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-polar-night/40 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full">{sidebarContent}</aside>
        </div>
      ) : null}
    </>
  );
}
