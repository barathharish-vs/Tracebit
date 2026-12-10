export type IntegrationCategory =
  | 'Source Control'
  | 'Communication'
  | 'Issue Tracking'
  | 'Testing';

export interface IntegrationItem {
  id: string;
  name: string;
  category: IntegrationCategory;
  description: string;
  connected: boolean;
}

export const DEMO_INTEGRATIONS: IntegrationItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    category: 'Source Control',
    description: 'Link stack traces to commits and open pull requests from investigations.',
    connected: true,
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Communication',
    description: 'Stream critical error alerts and investigation updates to engineering channels.',
    connected: false,
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    category: 'Communication',
    description: 'Post real-time triage notifications to Microsoft Teams channels.',
    connected: false,
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Communication',
    description: 'Send webhook notifications for new regressions to Discord.',
    connected: false,
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'Issue Tracking',
    description: 'Create and sync Jira tickets directly from Tracebit investigations.',
    connected: false,
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Issue Tracking',
    description: 'Two-way issue sync with Linear cycles and triage queues.',
    connected: true,
  },
  {
    id: 'playwright',
    name: 'Playwright',
    category: 'Testing',
    description: 'Export deterministic reproduction recipes as Playwright test specs.',
    connected: false,
  },
];
