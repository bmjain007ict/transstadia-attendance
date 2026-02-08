import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Login from './Login';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && user) {
      // If user is authenticated, check if they have the right role
      if (user.user_type === 'admin' && allowedRoles.includes('student')) {
        // Admin trying to access student routes - redirect to admin dashboard
        navigate('/admin', { replace: true });
      } else if (user.user_type === 'student' && !allowedRoles.includes('student')) {
        // Student trying to access non-student routes - redirect to homepage
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, user, allowedRoles, navigate]);

  if (!isAuthenticated) {
    return <Login />;
  }

  // Check if user has the required role
  if (user && !allowedRoles.includes(user.user_type)) {
    // User doesn't have the required role, redirect will happen in useEffect
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;