import { Routes, Route } from 'react-router';
import { GuestRoute } from './GuestRoute';
import { ProtectedRoute } from './ProtectedRoute';
import { publicRoutes, privateRoutes, fallbackRoute, rootElement } from './RouteConfig';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={rootElement}>
        {privateRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<ProtectedRoute roles={route.roles}>{route.element}</ProtectedRoute>}
          />
        ))}
        <Route path={fallbackRoute.path} element={fallbackRoute.element} />
      </Route>

      {publicRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={<GuestRoute>{route.element}</GuestRoute>}
        />
      ))}
    </Routes>
  );
};
