import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ApplyPage } from '@/features/curriculum/pages/ApplyPage';
import { EditCurriculumPage } from '@/features/curriculum/pages/EditCurriculumPage';
import { CandidateCurriculumPage } from '@/features/applications/pages/CandidateCurriculumPage';
import { CandidatesPage } from '@/features/applications/pages/CandidatesPage';
import { PublicOnly, RequireRole } from '@/features/auth/guards';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage';
import { SplashPage } from '@/features/auth/pages/SplashPage';
import { CompanyJobPage } from '@/features/jobs/pages/CompanyJobPage';
import { CandidateFeedPage, MyJobsPage } from '@/features/jobs/pages/CompanyJobLists';
import { CreateJobPage } from '@/features/jobs/pages/CreateJobPage';
import { EditJobPage } from '@/features/jobs/pages/EditJobPage';
import { FeedPage } from '@/features/jobs/pages/FeedPage';
import { JobPage } from '@/features/jobs/pages/JobPage';
import { SearchPage } from '@/features/jobs/pages/SearchPage';
import { NotificationsPage } from '@/features/notifications/pages/NotificationsPage';
import { EditProfilePage } from '@/features/profile/pages/EditProfilePage';
import { ProfilePage } from '@/features/profile/pages/ProfilePage';
import { paths } from './paths';

export const router = createBrowserRouter([
  { path: paths.root, element: <SplashPage /> },
  {
    element: <PublicOnly />,
    children: [
      { path: paths.login, element: <LoginPage /> },
      { path: paths.register, element: <RegisterPage /> },
      { path: paths.resetPassword, element: <ResetPasswordPage /> },
    ],
  },
  {
    element: <RequireRole role="user" />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: paths.user.feed, element: <FeedPage /> },
          { path: paths.user.job(), element: <JobPage /> },
          { path: paths.user.apply(), element: <ApplyPage /> },
          { path: paths.user.curriculum, element: <EditCurriculumPage /> },
          { path: paths.user.search, element: <SearchPage /> },
          { path: paths.user.notifications, element: <NotificationsPage /> },
          { path: paths.user.profile, element: <ProfilePage /> },
          { path: paths.user.editProfile, element: <EditProfilePage /> },
        ],
      },
    ],
  },
  {
    element: <RequireRole role="company" />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: paths.company.candidateFeed, element: <CandidateFeedPage /> },
          { path: paths.company.jobs, element: <MyJobsPage /> },
          { path: paths.company.newJob, element: <CreateJobPage /> },
          { path: paths.company.job(), element: <CompanyJobPage /> },
          { path: paths.company.editJob(), element: <EditJobPage /> },
          { path: paths.company.candidates(), element: <CandidatesPage /> },
          { path: paths.company.candidate(), element: <CandidateCurriculumPage /> },
          { path: paths.company.profile, element: <ProfilePage /> },
          { path: paths.company.editProfile, element: <EditProfilePage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to={paths.root} replace /> },
]);
