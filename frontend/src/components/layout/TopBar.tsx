import { useState } from 'react';
import { Bell, Calendar, Globe, Menu, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Dropdown, IconButton, SearchInput, type DropdownOption } from '../ui';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

const ENVIRONMENT_OPTIONS: DropdownOption[] = [
  { value: 'production', label: 'Production' },
  { value: 'staging', label: 'Staging' },
  { value: 'development', label: 'Development' },
];

const DATE_RANGE_OPTIONS: DropdownOption[] = [
  { value: '24h', label: 'Last 24 hours' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
];

const PROFILE_OPTIONS: DropdownOption[] = [
  { value: 'profile', label: 'Profile & Account', icon: <User className="h-3.5 w-3.5" /> },
  { value: 'settings', label: 'Project Settings' },
  { value: 'notifications', label: 'Notifications' },
];

export interface TopBarProps {
  breadcrumbs: BreadcrumbItem[];
  onOpenMobileMenu: () => void;
}

export function TopBar({ breadcrumbs, onOpenMobileMenu }: TopBarProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [environment, setEnvironment] = useState('production');
  const [dateRange, setDateRange] = useState('7d');

  const handleProfileAction = (value: string) => {
    if (value === 'profile') navigate('/settings/profile');
    if (value === 'settings') navigate('/settings');
    if (value === 'notifications') navigate('/notifications');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-white/85 backdrop-blur-md px-4 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <IconButton
          icon={<Menu className="h-5 w-5" />}
          label="Open navigation menu"
          onClick={onOpenMobileMenu}
          className="lg:hidden"
        />
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search..."
          aria-label="Global search"
          className="hidden md:flex w-48 lg:w-64"
        />

        <div className="hidden sm:block">
          <Dropdown
            ariaLabel="Environment"
            options={ENVIRONMENT_OPTIONS}
            value={environment}
            onChange={setEnvironment}
            align="right"
            trigger={
              <span className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-polar-night" aria-hidden="true" />
                <span>{ENVIRONMENT_OPTIONS.find((e) => e.value === environment)?.label}</span>
              </span>
            }
          />
        </div>

        <div className="hidden xl:block">
          <Dropdown
            ariaLabel="Date range"
            options={DATE_RANGE_OPTIONS}
            value={dateRange}
            onChange={setDateRange}
            align="right"
            trigger={
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-muted-grey" aria-hidden="true" />
                <span>{DATE_RANGE_OPTIONS.find((d) => d.value === dateRange)?.label}</span>
              </span>
            }
          />
        </div>

        <div className="relative">
          <IconButton
            icon={<Bell className="h-4 w-4" />}
            label="Notifications"
            variant="outline"
            onClick={() => navigate('/notifications')}
          />
          <span
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-aurora-green ring-2 ring-white"
            aria-hidden="true"
          />
        </div>

        <Dropdown
          ariaLabel="Account menu"
          options={PROFILE_OPTIONS}
          value=""
          onChange={handleProfileAction}
          align="right"
          trigger={<Avatar initials="ML" name="Maya Lin" size="sm" />}
        />
      </div>
    </header>
  );
}
