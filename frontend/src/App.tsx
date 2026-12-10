import { Navigate, Route, Routes } from 'react-router-dom';
import { InvestigationProvider } from './context/InvestigationContext';
import { OnboardingProvider } from './context/OnboardingContext';
import { ThemeProvider } from './context/ThemeContext';
import { AcceptInvitePage } from './pages/auth/AcceptInvitePage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';
import { OverviewPage } from './pages/dashboard/OverviewPage';
import { ErrorsPage } from './pages/errors/ErrorsPage';
import { InvestigationsListPage } from './pages/investigations/InvestigationsListPage';
import { InvestigationWorkspacePage } from './pages/investigations/InvestigationWorkspacePage';
import { ConnectProjectPage } from './pages/onboarding/ConnectProjectPage';
import { CreateProjectPage } from './pages/onboarding/CreateProjectPage';
import { CreateWorkspacePage } from './pages/onboarding/CreateWorkspacePage';
import { IntegrationsPage } from './pages/integrations/IntegrationsPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { ReproductionRecipesPage } from './pages/recipes/ReproductionRecipesPage';
import { SessionReplayPage } from './pages/sessions/SessionReplayPage';
import { SessionsListPage } from './pages/sessions/SessionsListPage';
import { NotificationPreferencesPage } from './pages/settings/NotificationPreferencesPage';
import { ProfileSettingsPage } from './pages/settings/ProfileSettingsPage';
import { ProjectSettingsPage } from './pages/settings/ProjectSettingsPage';
import { TeamManagementPage } from './pages/team/TeamManagementPage';

export function App() {
  return (
    <ThemeProvider>
      <OnboardingProvider>
        <InvestigationProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/overview" element={<OverviewPage />} />

          {/* Authentication */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/accept-invite" element={<AcceptInvitePage />} />

          {/* Onboarding */}
          <Route path="/onboarding/workspace" element={<CreateWorkspacePage />} />
          <Route path="/onboarding/project" element={<CreateProjectPage />} />
          <Route path="/onboarding/connect" element={<ConnectProjectPage />} />

          {/* Core Debugging & Investigation */}
          <Route path="/investigations" element={<InvestigationsListPage />} />
          <Route path="/investigations/:id" element={<InvestigationWorkspacePage />} />
          <Route path="/sessions" element={<SessionsListPage />} />
          <Route path="/sessions/:id" element={<SessionReplayPage />} />
          <Route path="/errors" element={<ErrorsPage />} />
          <Route path="/recipes" element={<ReproductionRecipesPage />} />

          {/* Team, Notifications, Integrations & Settings */}
          <Route path="/team" element={<TeamManagementPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<Navigate to="/settings/project" replace />} />
          <Route path="/settings/project" element={<ProjectSettingsPage />} />
          <Route path="/settings/notifications" element={<NotificationPreferencesPage />} />
          <Route path="/settings/profile" element={<ProfileSettingsPage />} />

          <Route path="*" element={<Navigate to="/overview" replace />} />
        </Routes>
      </InvestigationProvider>
    </OnboardingProvider>
    </ThemeProvider>
  );
}

export default App;
