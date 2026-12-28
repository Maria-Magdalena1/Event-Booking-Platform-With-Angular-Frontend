import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/index/index').then((m) => m.Index),
    pathMatch: 'full',
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/events/show-all/show-all').then((m) => m.ShowAll),
  },
  {
    path: 'events/add',
    loadComponent: () => import('./pages/events/add/add').then((m) => m.Add),
  },
  {
    path: 'events/:id/edit',
    loadComponent: () => import('./pages/events/edit/edit').then((m) => m.Edit),
  },
  {
    path: 'events/:id',
    loadComponent: () => import('./pages/events/details/details').then((m) => m.Details),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'admin/analytics/dashboard',
    loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
  },
  {
    path: 'user/profile',
    loadComponent: () => import('./pages/users/profile/profile').then((m) => m.Profile),
  },
  {
    path: 'user/profile/edit',
    loadComponent: () =>
      import('./pages/users/edit-profile/edit-profile').then((m) => m.EditProfile),
  },
  {
    path: 'bookings/create/:eventId',
    loadComponent: () => import('./pages/bookings/form/form').then((m) => m.Form),
  },
  {
    path: 'bookings/confirm/:bookingId',
    loadComponent: () =>
      import('./pages/bookings/confirmation/confirmation').then((m) => m.Confirmation),
  },
  {
    path: 'bookings/cancel/:bookingId',
    loadComponent: () =>
      import('./pages/bookings/confirmation/confirmation').then((m) => m.Confirmation),
  },
  {
    path: 'bookings/status/:bookingId',
    loadComponent: () => import('./pages/bookings/status/status').then((m) => m.Status),
  },
];
