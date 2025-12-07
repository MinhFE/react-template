import type { ReactNode } from 'react';
import { AppLayout } from '@/app/layout/AppLayout';
import { Dashboard } from '@/components/common/Dashboard';
import { Page404 } from '@/components/common/Page404';
import { LoginPage } from '@/features/auth/pages/Login.page';
import { UsersPage } from '@/features/users/pages/Users.page';

export type AppRoute = {
  path: string;
  element: ReactNode;
  protected?: boolean;
  roles?: string[];
};

export const publicRoutes: AppRoute[] = [
  {
    path: '/login',
    element: <LoginPage />,
  },
];

export const privateRoutes: AppRoute[] = [
  {
    path: '/',
    element: <Dashboard />,
    protected: true,
  },
  {
    path: '/users',
    element: <UsersPage />,
    protected: true,
    roles: ['admin'],
  },
];

export const fallbackRoute: AppRoute = {
  path: '*',
  element: <Page404 />,
};

export const rootElement = <AppLayout />;
