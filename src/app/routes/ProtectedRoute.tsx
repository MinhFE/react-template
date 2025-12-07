import type { PropsWithChildren } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Page403 } from '@/components/common/Page403';
import { useAuthStore } from '@/store/auth.store';
import { hasRequiredRole } from '@/utils/permissions';

type ProtectedRouteProps = PropsWithChildren<{
  roles?: string[];
}>;

export const ProtectedRoute = ({ children, roles }: ProtectedRouteProps) => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !hasRequiredRole(user?.roles ?? [], roles)) {
    return <Page403 />;
  }

  return children;
};
