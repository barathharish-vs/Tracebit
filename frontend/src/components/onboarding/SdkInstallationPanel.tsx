import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import type { ProjectEnvironment, ProjectPlatform } from '../../context/OnboardingContext';
import { Badge, Button } from '../ui';

export interface SdkInstallationPanelProps {
  projectId: string;
  platform: ProjectPlatform;
  environment: ProjectEnvironment;
}

export function SdkInstallationPanel({
  projectId,
  platform,
  environment,
}: SdkInstallationPanelProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const installCommand =
    platform === 'javascript'
      ? 'npm install @tracebit/browser'
      : `npm install @tracebit/browser # ${platform} integration`;

  const initSnippet = `import { Tracebit } from "@tracebit/browser";

Tracebit.init({
  projectId: "${projectId}",
  apiKey: "YOUR_PUBLIC_INGESTION_KEY",
  environment: "${environment}"
});`;

  const copyText = async (text: string, type: 'cmd' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'cmd') {
        setCopiedCmd(true);
        setTimeout(() => setCopiedCmd(false), 2000);
      } else {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      }
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-polar-night" aria-hidden="true" />
          <h3 className="font-display text-base text-polar-night">
            SDK Installation &amp; Initialization
          </h3>
        </div>
        <Badge variant="warning">Development Preview</Badge>
      </div>

      <p className="text-xs text-muted-grey leading-relaxed">
        The <code className="font-mono text-polar-night font-semibold">@tracebit/browser</code> package and API below are a proposed development preview to be implemented in a later phase (not yet published on npm).
      </p>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-polar-night">
            1. Proposed installation command
          </span>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={copiedCmd ? <Check className="h-3.5 w-3.5 text-polar-night" /> : <Copy className="h-3.5 w-3.5" />}
            onClick={() => copyText(installCommand, 'cmd')}
          >
            {copiedCmd ? 'Copied' : 'Copy'}
          </Button>
        </div>
        <pre className="overflow-x-auto rounded-xl border border-slate-blue bg-polar-night p-3.5 font-mono text-xs text-aurora-green shadow-sm">
          <code>{installCommand}</code>
        </pre>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-polar-night">
            2. Initialize in your application entry point
          </span>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={copiedCode ? <Check className="h-3.5 w-3.5 text-polar-night" /> : <Copy className="h-3.5 w-3.5" />}
            onClick={() => copyText(initSnippet, 'code')}
          >
            {copiedCode ? 'Copied' : 'Copy'}
          </Button>
        </div>
        <pre className="overflow-x-auto rounded-xl border border-slate-blue bg-polar-night p-4 font-mono text-xs leading-relaxed text-frost-white shadow-sm">
          <code>{initSnippet}</code>
        </pre>
      </div>
    </div>
  );
}
