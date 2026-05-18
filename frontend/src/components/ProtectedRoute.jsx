// components/ProtectedRoute.jsx
//
// A wrapper component that guards routes requiring authentication.
// If the user is NOT logged in (no token), they are redirected to /login.
// If they ARE logged in, the child route renders normally.

import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

/**
 * Usage in App.jsx:
 *
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/dashboard" element={<Dashboard />} />
 *     <Route path="/protected" element={<ProtectedData />} />
 *   </Route>
 */
export default function ProtectedRoute() {
  if (!isAuthenticated()) {
    // Redirect to login if there is no token in localStorage
    return <Navigate to="/login" replace />;
  }

  // Render the child route
  return <Outlet />;
}
