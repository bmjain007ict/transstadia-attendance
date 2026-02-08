import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import RoleBasedRedirect from './components/RoleBasedRedirect';
import Homepage from './components/Homepage';
import AdminDashboard from './components/AdminDashboard';
import SchoolPage from './components/SchoolPage';
import ProgramPage from './components/ProgramPage';
import SemesterPage from './components/SemesterPage';
import CumulativeAttendance from './components/CumulativeAttendance';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <Routes>
            {/* Root route - redirects based on user role */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['student', 'admin']}>
                <RoleBasedRedirect />
              </ProtectedRoute>
            } />
            
            {/* Student Routes - Only accessible to students */}
            <Route path="/" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Homepage />
              </ProtectedRoute>
            } />
            <Route path="/school/:schoolId" element={
              <ProtectedRoute allowedRoles={['student']}>
                <SchoolPage />
              </ProtectedRoute>
            } />
            <Route path="/school/:schoolId/:programId" element={
              <ProtectedRoute allowedRoles={['student']}>
                <ProgramPage />
              </ProtectedRoute>
            } />
            <Route path="/school/:schoolId/:programId/:semester" element={
              <ProtectedRoute allowedRoles={['student']}>
                <SemesterPage />
              </ProtectedRoute>
            } />
            <Route path="/school/:schoolId/:programId/:semester/cumulative-attendance" element={
              <ProtectedRoute allowedRoles={['student']}>
                <CumulativeAttendance />
              </ProtectedRoute>
            } />
            
            {/* Admin Routes - Only accessible to admins */}
            <Route path="/admin" element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } />
            
            {/* Catch all - redirect to dashboard for role-based routing */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;