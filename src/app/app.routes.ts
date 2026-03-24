import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () => import('./home/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'signup',
    redirectTo: 'signup-recipient',
    pathMatch: 'full',
  },
  {
    path: 'signup-recipient',
    loadComponent: () => import('./home/signup.page').then((m) => m.SignupPage),
  },
  {
    path: 'signup-donor',
    loadComponent: () =>
      import('./home/signup-donor.page').then((m) => m.SignupDonorPage),
  },
  {
    path: 'recipient-dashboard',
    redirectTo: 'recipient-home',
    pathMatch: 'full',
  },
  {
    path: 'recipient-home',
    loadComponent: () =>
      import('./home/recipient-home.page').then((m) => m.RecipientHomePage),
  },
  {
    path: 'recipient-find-jobs',
    loadComponent: () =>
      import('./home/recipient-find-jobs.page').then(
        (m) => m.RecipientFindJobsPage
      ),
  },
  {
    path: 'recipient-resume',
    loadComponent: () =>
      import('./home/recipient-resume.page').then(
        (m) => m.RecipientResumePage
      ),
  },
  {
    path: 'recipient-find-food',
    loadComponent: () =>
      import('./home/recipient-find-food.page').then(
        (m) => m.RecipientFindFoodPage
      ),
  },
  {
    path: 'recipient-match',
    loadComponent: () =>
      import('./home/recipient-match.page').then((m) => m.RecipientMatchPage),
  },
  {
    path: 'recipient-chat',
    loadComponent: () =>
      import('./home/recipient-chat.page').then((m) => m.RecipientChatPage),
  },
  {
    path: 'recipient-profile',
    loadComponent: () =>
      import('./home/recipient-profile.page').then(
        (m) => m.RecipientProfilePage
      ),
  },
  {
    path: 'recipient-dashboard-legacy',
    loadComponent: () =>
      import('./home/recipient-dashboard.page').then(
        (m) => m.RecipientDashboardPage
      ),
  },
  {
    path: 'donor-dashboard',
    loadComponent: () =>
      import('./home/donor-dashboard.page').then((m) => m.DonorDashboardPage),
  },
  {
    path: 'donor-food-donation',
    loadComponent: () =>
      import('./home/donor-food-donation.page').then(
        (m) => m.DonorFoodDonationPage
      ),
  },
  {
    path: 'donor-job-offering',
    loadComponent: () =>
      import('./home/donor-job-offering.page').then(
        (m) => m.DonorJobOfferingPage
      ),
  },
  {
    path: 'donor-chat',
    loadComponent: () =>
      import('./home/donor-chat.page').then((m) => m.DonorChatPage),
  },
  {
    path: 'donor-profile',
    loadComponent: () =>
      import('./home/donor-profile.page').then((m) => m.DonorProfilePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
