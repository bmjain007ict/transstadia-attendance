import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Login from './Login';

interface AdminRouteProps {
  children: React.ReactNode;
}

const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && user) {
      // If user is authenticated but not an admin, redirect to student homepage
      if (user.user_type !== 'admin') {
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated) {
    return <Login />;
  }

  // Check if user is admin
  if (user?.user_type !== 'admin') {
    // Non-admin user, redirect will happen in useEffect
    return null;
  }

  return <>{children}</>;
};

export default AdminRoute;