// Data Manager Utility for persisting student data
// This handles saving and loading student data with multiple persistence strategies

export interface StudentData {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  program: string;
  school: string;
  semester: number;
  enrollment_number: string;
  phone?: string;
  created_at: string;
  password?: string;
  academic_year?: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  guardian_name?: string;
  guardian_phone?: string;
}

// Save students data with multiple strategies
export const saveStudentsToFile = async (students: StudentData[]): Promise<boolean> => {
  try {
    // Strategy 1: Save to localStorage for immediate persistence
    localStorage.setItem('transstadia_students', JSON.stringify(students));
    localStorage.setItem('transstadia_students_timestamp', new Date().toISOString());
    
    // Strategy 2: Create downloadable JSON file for manual replacement
    const dataStr = JSON.stringify(students, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transstadia-students-final.json';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Strategy 3: Try to save via a simple API call (if available)
    try {
      const response = await fetch('/api/save-students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ students }),
      });
      
      if (response.ok) {
        console.log('✅ Data saved to server successfully');
      }
    } catch (apiError) {
      // API not available, that's okay - we have other strategies
      console.log('ℹ️ Server API not available, using local storage and file download');
    }
    
    return true;
  } catch (error) {
    console.error('Error saving students data:', error);
    return false;
  }
};

// Load students data with fallback strategies
export const loadStudentsFromStorage = (): StudentData[] => {
  try {
    // Try localStorage first
    const stored = localStorage.getItem('transstadia_students');
    if (stored) {
      const students = JSON.parse(stored);
      const timestamp = localStorage.getItem('transstadia_students_timestamp');
      console.log(`📊 Loaded ${students.length} students from local storage (saved: ${timestamp})`);
      return students;
    }
    
    return [];
  } catch (error) {
    console.error('Error loading students from storage:', error);
    return [];
  }
};

// Clear all stored data
export const clearStoredData = (): void => {
  localStorage.removeItem('transstadia_students');
  localStorage.removeItem('transstadia_students_timestamp');
  console.log('🧹 Cleared all stored student data');
};

// Get storage info
export const getStorageInfo = (): { hasData: boolean; count: number; timestamp: string | null } => {
  const stored = localStorage.getItem('transstadia_students');
  const timestamp = localStorage.getItem('transstadia_students_timestamp');
  
  if (stored) {
    try {
      const students = JSON.parse(stored);
      return {
        hasData: true,
        count: students.length,
        timestamp
      };
    } catch {
      return { hasData: false, count: 0, timestamp: null };
    }
  }
  
  return { hasData: false, count: 0, timestamp: null };
};

// Export students to CSV
export const exportStudentsToCSV = (students: StudentData[]): void => {
  const headers = [
    'Username', 'First Name', 'Last Name', 'Email', 'Program', 'School', 
    'Semester', 'Enrollment Number', 'Phone', 'Academic Year', 'Date of Birth',
    'Gender', 'Address', 'Guardian Name', 'Guardian Phone'
  ];
  
  const csvContent = [
    headers.join(','),
    ...students.map(student => [
      student.username,
      student.first_name,
      student.last_name,
      student.email,
      student.program,
      student.school,
      student.semester,
      student.enrollment_number,
      student.phone || '',
      student.academic_year || '',
      student.date_of_birth || '',
      student.gender || '',
      student.address || '',
      student.guardian_name || '',
      student.guardian_phone || ''
    ].map(field => `"${field}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `students-export-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

// Export students to Excel-compatible format
export const exportStudentsToExcel = (students: StudentData[]): void => {
  const headers = [
    'username', 'first_name', 'last_name', 'email', 'program', 'school', 
    'semester', 'enrollment_number', 'phone', 'academic_year', 'date_of_birth',
    'gender', 'address', 'guardian_name', 'guardian_phone', 'password'
  ];
  
  const csvContent = [
    headers.join(','),
    ...students.map(student => [
      student.username,
      student.first_name,
      student.last_name,
      student.email,
      student.program,
      student.school,
      student.semester,
      student.enrollment_number,
      student.phone || '',
      student.academic_year || '',
      student.date_of_birth || '',
      student.gender || '',
      student.address || '',
      student.guardian_name || '',
      student.guardian_phone || '',
      student.password || 'TU@12345'
    ].map(field => `"${field}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `students-excel-format-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

// Validate student data
export const validateStudentData = (student: Partial<StudentData>): string[] => {
  const errors: string[] = [];
  
  if (!student.username?.trim()) errors.push('Username is required');
  if (!student.first_name?.trim()) errors.push('First name is required');
  if (!student.last_name?.trim()) errors.push('Last name is required');
  if (!student.email?.trim()) errors.push('Email is required');
  if (!student.program?.trim()) errors.push('Program is required');
  if (!student.school?.trim()) errors.push('School is required');
  
  // Email validation
  if (student.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
    errors.push('Invalid email format');
  }
  
  // Username validation (no spaces, special characters)
  if (student.username && !/^[a-zA-Z0-9._-]+$/.test(student.username)) {
    errors.push('Username can only contain letters, numbers, dots, hyphens, and underscores');
  }
  
  return errors;
};