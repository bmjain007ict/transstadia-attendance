import React, { createContext, useContext, useState, ReactNode } from 'react';
import studentsData from '../../transstadia-students-final.json';

interface User {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  program?: string;
  school?: string;
  semester?: number;
  academic_year?: string;
  enrollment_number?: string;
  role?: string;
  full_name?: string;
  permissions?: string[];
  user_type: 'student' | 'admin';
  password_changed?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; requiresPasswordChange?: boolean }>;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock admin users
const mockAdmins = [
  { username: 'admin', email: 'admin@tsuniv.edu.in', password: 'Admin@123', full_name: 'System Administrator', role: 'super_admin' },
  { username: 'principal', email: 'principal@tsuniv.edu.in', password: 'Principal@123', full_name: 'Dr. Rajesh Kumar', role: 'principal' },
  { username: 'registrar', email: 'registrar@tsuniv.edu.in', password: 'Registrar@123', full_name: 'Prof. Sunita Sharma', role: 'registrar' }
];

// Load all students from JSON file and add password_changed flag
const allStudents = studentsData.map(student => ({
  ...student,
  password_changed: false // All students need to change password on first login
}));

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string): Promise<{ success: boolean; requiresPasswordChange?: boolean }> => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      // Check admin users first (email-based login)
      const admin = mockAdmins.find(a => a.email === email && a.password === password);
      if (admin) {
        setUser({
          id: '1',
          username: admin.username,
          first_name: admin.full_name.split(' ')[0],
          last_name: admin.full_name.split(' ').slice(1).join(' '),
          email: admin.email,
          role: admin.role,
          full_name: admin.full_name,
          permissions: ['read', 'write', 'delete'],
          user_type: 'admin',
          password_changed: true
        });
        return { success: true };
      }

      // Check student users (email-based login)
      const student = allStudents.find(s => s.email === email && s.password === password);
      if (student) {
        const userData: User = {
          id: student.username,
          username: student.username,
          first_name: student.first_name,
          last_name: student.last_name,
          email: student.email,
          program: student.program,
          school: student.school,
          semester: student.semester,
          academic_year: student.academic_year,
          enrollment_number: student.enrollment_number,
          user_type: 'student',
          password_changed: student.password_changed
        };

        // Always log the user in, regardless of password_changed status
        setUser(userData);
        return { success: true };
      }

      return { success: false };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    setLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In a real app, you would validate the current password and update in database
      // For demo purposes, we'll just simulate success and validate current password
      
      // Find the student and update their password_changed flag
      const studentIndex = allStudents.findIndex(s => s.email === user?.email);
      if (studentIndex !== -1) {
        // Validate current password
        if (allStudents[studentIndex].password !== currentPassword) {
          return false;
        }
        
        allStudents[studentIndex].password_changed = true;
        allStudents[studentIndex].password = newPassword;
        
        // Update user state
        if (user) {
          setUser({
            ...user,
            password_changed: true
          });
        }
      }
      
      return true;
    } catch (error) {
      console.error('Password change error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    changePassword,
    isAuthenticated: !!user,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};