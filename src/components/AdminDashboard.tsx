import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import studentsData from '../../transstadia-students-final.json';
import ExcelUploader from './ExcelUploader';
import { ExcelStudent } from '../utils/excelReader';
import { saveStudentsToFile, loadStudentsFromStorage, exportStudentsToCSV, exportStudentsToExcel, validateStudentData, StudentData, getStorageInfo, clearStoredData } from '../utils/dataManager';
import { 
  Users, 
  UserPlus, 
  Edit, 
  Trash2, 
  Search, 
  Download,
  BarChart3,
  LogOut,
  Database,
  FileText,
  Plus,
  X,
  BookOpen,
  GraduationCap,
  Building,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Upload,
  Save,
  AlertTriangle
} from 'lucide-react';

interface Student {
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

interface Subject {
  id: string;
  name: string;
  googleSheetUrl: string;
}

interface Semester {
  id: string;
  number: number;
  subjects: Subject[];
}

interface Program {
  id: string;
  name: string;
  school: string;
  semesters: Semester[];
}

interface School {
  id: string;
  name: string;
  displayName: string;
  programs: Program[];
}

// Initial academic structure data
const initialSchools: School[] = [
  {
    id: 'management',
    name: 'management',
    displayName: 'School of Management',
    programs: [
      {
        id: 'bba',
        name: 'Bachelor of Business Administration',
        school: 'management',
        semesters: [
          {
            id: 'bba-2',
            number: 2,
            subjects: [
              { id: 'bs', name: 'Business Statistics', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA2_BusinessStats' },
              { id: 'cml', name: 'Corporate & Mercantile Law', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA2_CorpLaw' },
              { id: 'me', name: 'Macro-Economics', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA2_MacroEcon' }
            ]
          },
          {
            id: 'bba-4',
            number: 4,
            subjects: [
              { id: 'cf', name: 'Corporate Finance', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA4_CorpFinance' },
              { id: 'ob', name: 'Organizational Behavior', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA4_OrgBehavior' },
              { id: 'sm', name: 'Strategic Management', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA4_StratMgmt' }
            ]
          },
          {
            id: 'bba-6',
            number: 6,
            subjects: [
              { id: 'im', name: 'International Marketing', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA6_IntlMarketing' },
              { id: 'fm', name: 'Financial Management', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA6_FinMgmt' },
              { id: 'hrm', name: 'Human Resource Management', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BBA6_HRM' }
            ]
          }
        ]
      },
      {
        id: 'bcom',
        name: 'Bachelor of Commerce',
        school: 'management',
        semesters: [
          {
            id: 'bcom-6',
            number: 6,
            subjects: [
              { id: 'af', name: 'Advanced Finance', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BCOM6_AdvFinance' },
              { id: 'at', name: 'Advanced Taxation', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BCOM6_AdvTax' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'computer-science',
    name: 'computer-science',
    displayName: 'School of Computer Studies and Emerging Technology',
    programs: [
      {
        id: 'bsc-cs',
        name: 'Bachelor of Science (Computer Science)',
        school: 'computer-science',
        semesters: [
          {
            id: 'bsc-cs-4',
            number: 4,
            subjects: [
              { id: 'ds', name: 'Data Structures', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCCS4_DataStruct' },
              { id: 'algo', name: 'Algorithms', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCCS4_Algorithms' }
            ]
          },
          {
            id: 'bsc-cs-6',
            number: 6,
            subjects: [
              { id: 'se', name: 'Software Engineering', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCCS6_SoftEng' },
              { id: 'db', name: 'Database Management', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCCS6_Database' }
            ]
          }
        ]
      },
      {
        id: 'bca',
        name: 'Bachelor of Computer Application',
        school: 'computer-science',
        semesters: [
          {
            id: 'bca-2',
            number: 2,
            subjects: [
              { id: 'prog', name: 'Programming Fundamentals', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BCA2_Programming' },
              { id: 'web', name: 'Web Development', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BCA2_WebDev' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sports',
    name: 'sports',
    displayName: 'School of Sports Studies',
    programs: [
      {
        id: 'bsc-sm',
        name: 'Bachelor of Science (Sports Management)',
        school: 'sports',
        semesters: [
          {
            id: 'bsc-sm-4',
            number: 4,
            subjects: [
              { id: 'sm1', name: 'Sports Management', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCSM4_SportsMgmt' },
              { id: 'pe', name: 'Physical Education', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCSM4_PhysEd' }
            ]
          },
          {
            id: 'bsc-sm-6',
            number: 6,
            subjects: [
              { id: 'sa', name: 'Sports Analytics', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCSM6_Analytics' },
              { id: 'sb', name: 'Sports Business', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1BSCSM6_Business' }
            ]
          }
        ]
      },
      {
        id: 'msc-sem',
        name: 'Master of Science (Sports and Event Management)',
        school: 'sports',
        semesters: [
          {
            id: 'msc-sem-2',
            number: 2,
            subjects: [
              { id: 'aep', name: 'Advanced Event Planning', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1MSCSEM2_EventPlanning' },
              { id: 'sfm', name: 'Sports Facility Management', googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1MSCSEM2_FacilityMgmt' }
            ]
          }
        ]
      }
    ]
  }
];

// Convert JSON data to Student format
const convertToStudentFormat = (jsonData: any[]): Student[] => {
  return jsonData.map((student, index) => ({
    id: (index + 1).toString(),
    username: student.username,
    first_name: student.first_name,
    last_name: student.last_name,
    email: student.email,
    program: student.program,
    school: student.school,
    semester: student.semester,
    enrollment_number: student.enrollment_number,
    phone: student.phone,
    created_at: student.date_of_birth || '2023-01-15',
    password: student.password || 'TU@12345',
    academic_year: student.academic_year,
    date_of_birth: student.date_of_birth,
    gender: student.gender,
    address: student.address,
    guardian_name: student.guardian_name,
    guardian_phone: student.guardian_phone
  }));
};

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  
  // Student management state
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSchool, setSelectedSchool] = useState('all');
  const [selectedProgram, setSelectedProgram] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalSchools: 0,
    totalPrograms: 0,
    recentLogins: 24
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage] = useState(20);
  const [sortField, setSortField] = useState<keyof Student>('first_name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Academic structure state
  const [schools] = useState<School[]>(initialSchools);
  
  // UI state
  const [activeTab, setActiveTab] = useState<'students' | 'academic'>('students');
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showExcelUploader, setShowExcelUploader] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [expandedSchools, setExpandedSchools] = useState<Set<string>>(new Set());
  const [expandedPrograms, setExpandedPrograms] = useState<Set<string>>(new Set());
  const [expandedSemesters, setExpandedSemesters] = useState<Set<string>>(new Set());
  
  // Data persistence state
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [showDataPersistenceInfo, setShowDataPersistenceInfo] = useState(false);

  // Form state for student
  const [studentForm, setStudentForm] = useState<Partial<Student>>({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    program: '',
    school: '',
    semester: 1,
    enrollment_number: '',
    phone: '',
    password: 'TU@12345',
    academic_year: '2023-24',
    date_of_birth: '',
    gender: 'Male',
    address: '',
    guardian_name: '',
    guardian_phone: ''
  });

  // Academic structure editing state
  const [showAcademicModal, setShowAcademicModal] = useState(false);
  const [academicModalType, setAcademicModalType] = useState<'school' | 'program' | 'semester' | 'subject'>('school');
  const [academicForm, setAcademicForm] = useState<any>({});
  const [editingAcademicItem, setEditingAcademicItem] = useState<any>(null);

  // Load real student data on component mount
  useEffect(() => {
    // Try to load from JSON file first, then fallback to localStorage
    let realStudents: Student[] = [];
    
    if (studentsData && studentsData.length > 0) {
      // Load from JSON file
      realStudents = convertToStudentFormat(studentsData);
    } else {
      // Fallback to localStorage
      const storedStudents = loadStudentsFromStorage();
      if (storedStudents.length > 0) {
        realStudents = storedStudents.map((student, index) => ({
          ...student,
          id: (index + 1).toString()
        }));
      }
    }
    
    setStudents(realStudents);
    
    // Calculate stats from real data
    const schoolsSet = new Set(realStudents.map(s => s.school));
    const programsSet = new Set(realStudents.map(s => s.program));
    
    setStats({
      totalStudents: realStudents.length,
      totalSchools: schoolsSet.size,
      totalPrograms: programsSet.size,
      recentLogins: Math.floor(realStudents.length * 0.3)
    });
  }, []);

  // Data persistence function
  const saveStudentsData = async (updatedStudents: Student[]) => {
    setIsSaving(true);
    setSaveStatus('saving');
    
    try {
      const success = await saveStudentsToFile(updatedStudents);
      if (success) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus('idle'), 3000);
      } else {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Error saving data:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 5000);
    } finally {
      setIsSaving(false);
    }
  };

  // Student CRUD operations
  const handleAddStudent = () => {
    setEditingStudent(null);
    setStudentForm({
      username: '',
      first_name: '',
      last_name: '',
      email: '',
      program: '',
      school: '',
      semester: 1,
      enrollment_number: '',
      phone: '',
      password: 'TU@12345',
      academic_year: '2023-24',
      date_of_birth: '',
      gender: 'Male',
      address: '',
      guardian_name: '',
      guardian_phone: ''
    });
    setShowStudentModal(true);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setStudentForm(student);
    setShowStudentModal(true);
  };

  const handleSaveStudent = async () => {
    if (!studentForm.username || !studentForm.first_name || !studentForm.email || !studentForm.school || !studentForm.program || !studentForm.enrollment_number) {
      alert('Please fill in all required fields');
      return;
    }

    // Automatically set last_name to first_name
    const studentData = {
      ...studentForm,
      last_name: studentForm.first_name
    };

    // Validate student data
    const validationErrors = validateStudentData(studentData);
    if (validationErrors.length > 0) {
      alert('Validation errors:\n' + validationErrors.join('\n'));
      return;
    }

    let updatedStudents: Student[];

    if (editingStudent) {
      // Update existing student
      updatedStudents = students.map(s => 
        s.id === editingStudent.id 
          ? { ...studentData, id: editingStudent.id } as Student
          : s
      );
    } else {
      // Add new student
      const newStudent: Student = {
        ...studentData,
        id: (students.length + 1).toString(),
        created_at: new Date().toISOString().split('T')[0]
      } as Student;
      updatedStudents = [...students, newStudent];
      setStats(prev => ({ ...prev, totalStudents: prev.totalStudents + 1 }));
    }

    setStudents(updatedStudents);
    setShowStudentModal(false);
    setEditingStudent(null);

    // Save to persistent storage
    await saveStudentsData(updatedStudents);
  };

  const handleExcelImport = async (excelStudents: ExcelStudent[]) => {
    // Convert Excel students to Student format
    const newStudents: Student[] = excelStudents.map((excelStudent, index) => ({
      id: (students.length + index + 1).toString(),
      username: excelStudent.username || `student${students.length + index + 1}`,
      first_name: excelStudent.first_name || '',
      last_name: excelStudent.first_name || '', // Set last_name to first_name
      email: excelStudent.email || '',
      program: excelStudent.program || '',
      school: excelStudent.school || '',
      semester: excelStudent.semester || 1,
      enrollment_number: excelStudent.enrollment_number || '',
      phone: excelStudent.phone,
      created_at: new Date().toISOString().split('T')[0],
      password: excelStudent.password || 'TU@12345',
      academic_year: excelStudent.academic_year,
      date_of_birth: excelStudent.date_of_birth,
      gender: excelStudent.gender,
      address: excelStudent.address,
      guardian_name: excelStudent.guardian_name,
      guardian_phone: excelStudent.guardian_phone
    }));

    // Add new students to existing list
    const updatedStudents = [...students, ...newStudents];
    setStudents(updatedStudents);
    setStats(prev => ({ 
      ...prev, 
      totalStudents: prev.totalStudents + newStudents.length 
    }));

    // Save to persistent storage
    await saveStudentsData(updatedStudents);

    alert(`Successfully imported ${newStudents.length} students from Excel file!`);
    setShowDataPersistenceInfo(true);
  };

  const handleDeleteStudent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    const updatedStudents = students.filter(s => s.id !== id);
    setStudents(updatedStudents);
    setStats(prev => ({ ...prev, totalStudents: prev.totalStudents - 1 }));

    // Save to persistent storage
    await saveStudentsData(updatedStudents);
  };

  // Academic structure helper functions
  const toggleExpanded = (type: 'school' | 'program' | 'semester', id: string) => {
    const setters = {
      school: setExpandedSchools,
      program: setExpandedPrograms,
      semester: setExpandedSemesters
    };
    
    const setter = setters[type];
    setter(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleAddAcademicItem = (type: 'school' | 'program' | 'semester' | 'subject', parentData?: any) => {
    setAcademicModalType(type);
    setEditingAcademicItem(null);
    
    // Initialize form based on type
    switch (type) {
      case 'school':
        setAcademicForm({ name: '', displayName: '' });
        break;
      case 'program':
        setAcademicForm({ name: '', school: parentData?.schoolId || '' });
        break;
      case 'semester':
        setAcademicForm({ number: 1, programId: parentData?.programId || '' });
        break;
      case 'subject':
        setAcademicForm({ name: '', googleSheetUrl: '', semesterId: parentData?.semesterId || '' });
        break;
    }
    
    setShowAcademicModal(true);
  };

  const handleEditAcademicItem = (type: 'school' | 'program' | 'semester' | 'subject', item: any) => {
    setAcademicModalType(type);
    setEditingAcademicItem(item);
    setAcademicForm(item);
    setShowAcademicModal(true);
  };

  const handleSaveAcademicItem = () => {
    // Implementation for saving academic items would go here
    // This would update the schools state based on the type and form data
    setShowAcademicModal(false);
    setEditingAcademicItem(null);
  };

  // Enhanced filtering and sorting
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.enrollment_number.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Map school keys to full names for comparison
    const schoolMap: Record<string, string> = {
      'management': 'School of Management',
      'sports': 'School of Sports Studies',
      'computer-science': 'School of Computer Studies and Emerging Technology'
    };
    
    // Trim whitespace from student data for comparison
    const studentSchool = student.school?.trim();
    const studentProgram = student.program?.trim();
    
    const matchesSchool = selectedSchool === 'all' || 
                         studentSchool === selectedSchool || 
                         studentSchool === schoolMap[selectedSchool];
    
    const matchesProgram = selectedProgram === 'all' || studentProgram === selectedProgram;
    const matchesSemester = selectedSemester === 'all' || student.semester.toString() === selectedSemester;
    
    return matchesSearch && matchesSchool && matchesProgram && matchesSemester;
  });

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    // Handle undefined values
    if (aValue === undefined && bValue === undefined) return 0;
    if (aValue === undefined) return sortDirection === 'asc' ? 1 : -1;
    if (bValue === undefined) return sortDirection === 'asc' ? -1 : 1;
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);
  const startIndex = (currentPage - 1) * studentsPerPage;
  const endIndex = startIndex + studentsPerPage;
  const currentStudents = sortedStudents.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field: keyof Student) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1); // Reset to first page when sorting
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Reset pagination when filters change
  const resetPagination = () => {
    setCurrentPage(1);
  };

  const exportToCSV = () => {
    exportStudentsToCSV(sortedStudents);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img 
                src="/WhatsApp Image 2025-06-19 at 16.44.47.jpeg" 
                alt="Transstadia University Logo" 
                className="w-16 h-16 object-contain"
              />
              <div>
                <h1 className="text-3xl font-bold text-blue-800">Admin Dashboard</h1>
                <p className="text-lg text-blue-600">Transstadia University Management System</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg">
                <Database className="w-5 h-5 text-blue-600" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-800">{user?.full_name}</p>
                  <p className="text-blue-600 capitalize">{user?.role}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
          <button
            onClick={() => setActiveTab('students')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'students'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Student Management</span>
          </button>
          <button
            onClick={() => setActiveTab('academic')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'academic'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <GraduationCap className="w-5 h-5" />
            <span>Academic Structure</span>
          </button>
        </div>

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Students</p>
                    <p className="text-3xl font-bold text-blue-600">{stats.totalStudents}</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-500" />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Schools</p>
                    <p className="text-3xl font-bold text-green-600">{stats.totalSchools}</p>
                  </div>
                  <Building className="w-12 h-12 text-green-500" />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Programs</p>
                    <p className="text-3xl font-bold text-purple-600">{stats.totalPrograms}</p>
                  </div>
                  <GraduationCap className="w-12 h-12 text-purple-500" />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Recent Logins</p>
                    <p className="text-3xl font-bold text-orange-600">{stats.recentLogins}</p>
                  </div>
                  <BarChart3 className="w-12 h-12 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => { setSearchTerm(e.target.value); resetPagination(); }}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <select
                    value={selectedSchool}
                    onChange={(e) => { setSelectedSchool(e.target.value); resetPagination(); }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Schools</option>
                    <option value="management">School of Management</option>
                    <option value="computer-science">School of Computer Studies and Emerging Technology</option>
                    <option value="sports">School of Sports Studies</option>
                  </select>
                  
                  <select
                    value={selectedProgram}
                    onChange={(e) => { setSelectedProgram(e.target.value); resetPagination(); }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Programs</option>
                    <option value="Bachelor of Business Administration">Bachelor of Business Administration</option>
                    <option value="Bachelor of Commerce">Bachelor of Commerce</option>
                    <option value="Bachelor of Science (Computer Science)">Bachelor of Science (Computer Science)</option>
                    <option value="Bachelor of Science (Sports Management)">Bachelor of Science (Sports Management)</option>
                    <option value="Bachelor of Computer Application">Bachelor of Computer Application</option>
                    <option value="Master of Science (Sports and Event Management)">Master of Science (Sports and Event Management)</option>
                    <option value="MBA">MBA</option>
                    <option value="MCA">MCA</option>
                  </select>
                  
                  <select
                    value={selectedSemester}
                    onChange={(e) => { setSelectedSemester(e.target.value); resetPagination(); }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Semesters</option>
                    <option value="2">Semester 2</option>
                    <option value="4">Semester 4</option>
                    <option value="6">Semester 6</option>
                  </select>
                </div>
                
                <div className="flex space-x-3">
                  {/* Save Status Indicator */}
                  {saveStatus !== 'idle' && (
                    <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                      saveStatus === 'saving' ? 'bg-blue-100 text-blue-800' :
                      saveStatus === 'success' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {saveStatus === 'saving' && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>}
                      {saveStatus === 'success' && <Save className="w-4 h-4" />}
                      {saveStatus === 'error' && <AlertTriangle className="w-4 h-4" />}
                      <span className="text-sm font-medium">
                        {saveStatus === 'saving' && 'Saving...'}
                        {saveStatus === 'success' && 'Data Saved'}
                        {saveStatus === 'error' && 'Save Failed'}
                      </span>
                    </div>
                  )}
                  
                  {/* Export Dropdown */}
                  <div className="relative group">
                    <button className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                      <Download className="w-4 h-4" />
                      <span>Export</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                      <button
                        onClick={exportToCSV}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-t-lg flex items-center space-x-2"
                      >
                        <Download className="w-4 h-4 text-green-600" />
                        <span>Export as CSV</span>
                      </button>
                      <button
                        onClick={() => exportStudentsToExcel(sortedStudents)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-b-lg flex items-center space-x-2"
                      >
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span>Export as Excel Format</span>
                      </button>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setShowExcelUploader(true)}
                    className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Import Excel</span>
                  </button>
                  
                  <button
                    onClick={handleAddStudent}
                    className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Add Student</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Students Table */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('first_name')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>Student</span>
                          {sortField === 'first_name' && (
                            <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                          )}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('program')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>Program</span>
                          {sortField === 'program' && (
                            <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                          )}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('school')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>School</span>
                          {sortField === 'school' && (
                            <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                          )}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('semester')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>Semester</span>
                          {sortField === 'semester' && (
                            <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                          )}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('enrollment_number')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>Enrollment</span>
                          {sortField === 'enrollment_number' && (
                            <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                          )}
                        </div>
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {student.first_name}
                            </div>
                            <div className="text-sm text-gray-500">{student.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.program}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">{student.school}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.semester}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.enrollment_number}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditStudent(student)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteStudent(student.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination Controls */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <span>Showing</span>
                  <span className="font-medium">{startIndex + 1}</span>
                  <span>to</span>
                  <span className="font-medium">{Math.min(endIndex, sortedStudents.length)}</span>
                  <span>of</span>
                  <span className="font-medium">{sortedStudents.length}</span>
                  <span>students</span>
                  {sortedStudents.length !== students.length && (
                    <span className="text-gray-500">
                      (filtered from {students.length} total)
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
                  >
                    Previous
                  </button>
                  
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`px-3 py-1 text-sm rounded-md transition-colors ${
                            currentPage === pageNum
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Academic Structure Tab */}
        {activeTab === 'academic' && (
          <div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Academic Structure Management</h2>
                <button
                  onClick={() => handleAddAcademicItem('school')}
                  className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add School</span>
                </button>
              </div>

              {/* Academic Structure Tree */}
              <div className="space-y-4">
                {schools.map((school) => (
                  <div key={school.id} className="border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-t-lg">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => toggleExpanded('school', school.id)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          {expandedSchools.has(school.id) ? (
                            <ChevronDown className="w-5 h-5" />
                          ) : (
                            <ChevronRight className="w-5 h-5" />
                          )}
                        </button>
                        <Building className="w-6 h-6 text-blue-500" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">{school.displayName}</h3>
                          <p className="text-sm text-gray-500">{school.programs.length} programs</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleAddAcademicItem('program', { schoolId: school.id })}
                          className="flex items-center space-x-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add Program</span>
                        </button>
                        <button
                          onClick={() => handleEditAcademicItem('school', school)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {expandedSchools.has(school.id) && (
                      <div className="p-4 space-y-3">
                        {school.programs.map((program) => (
                          <div key={program.id} className="border border-gray-100 rounded-lg ml-6">
                            <div className="flex items-center justify-between p-3 bg-gray-25">
                              <div className="flex items-center space-x-3">
                                <button
                                  onClick={() => toggleExpanded('program', program.id)}
                                  className="text-gray-500 hover:text-gray-700"
                                >
                                  {expandedPrograms.has(program.id) ? (
                                    <ChevronDown className="w-4 h-4" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4" />
                                  )}
                                </button>
                                <GraduationCap className="w-5 h-5 text-green-500" />
                                <div>
                                  <h4 className="font-medium text-gray-800">{program.name}</h4>
                                  <p className="text-xs text-gray-500">{program.semesters.length} semesters</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => handleAddAcademicItem('semester', { programId: program.id })}
                                  className="flex items-center space-x-1 bg-purple-500 hover:bg-purple-600 text-white px-2 py-1 rounded text-xs"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>Add Semester</span>
                                </button>
                                <button
                                  onClick={() => handleEditAcademicItem('program', program)}
                                  className="text-blue-600 hover:text-blue-800"
                                >
                                  <Edit className="w-3 h-3" />
                                </button>
                              </div>
                            </div>

                            {expandedPrograms.has(program.id) && (
                              <div className="p-3 space-y-2">
                                {program.semesters.map((semester) => (
                                  <div key={semester.id} className="border border-gray-50 rounded ml-6">
                                    <div className="flex items-center justify-between p-2 bg-gray-10">
                                      <div className="flex items-center space-x-2">
                                        <button
                                          onClick={() => toggleExpanded('semester', semester.id)}
                                          className="text-gray-500 hover:text-gray-700"
                                        >
                                          {expandedSemesters.has(semester.id) ? (
                                            <ChevronDown className="w-4 h-4" />
                                          ) : (
                                            <ChevronRight className="w-4 h-4" />
                                          )}
                                        </button>
                                        <FileText className="w-4 h-4 text-purple-500" />
                                        <div>
                                          <span className="text-sm font-medium text-gray-800">Semester {semester.number}</span>
                                          <p className="text-xs text-gray-500">{semester.subjects.length} subjects</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <button
                                          onClick={() => handleAddAcademicItem('subject', { semesterId: semester.id })}
                                          className="flex items-center space-x-1 bg-orange-500 hover:bg-orange-600 text-white px-2 py-1 rounded text-xs"
                                        >
                                          <Plus className="w-3 h-3" />
                                          <span>Add Subject</span>
                                        </button>
                                        <button
                                          onClick={() => handleEditAcademicItem('semester', semester)}
                                          className="text-blue-600 hover:text-blue-800"
                                        >
                                          <Edit className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </div>

                                    {expandedSemesters.has(semester.id) && (
                                      <div className="p-2 space-y-1">
                                        {semester.subjects.map((subject) => (
                                          <div key={subject.id} className="flex items-center justify-between p-2 bg-white rounded border ml-6">
                                            <div className="flex items-center space-x-2">
                                              <BookOpen className="w-4 h-4 text-orange-500" />
                                              <span className="text-sm text-gray-800">{subject.name}</span>
                                              <a
                                                href={subject.googleSheetUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-500 hover:text-blue-700"
                                              >
                                                <ExternalLink className="w-3 h-3" />
                                              </a>
                                            </div>
                                            <button
                                              onClick={() => handleEditAcademicItem('subject', subject)}
                                              className="text-blue-600 hover:text-blue-800"
                                            >
                                              <Edit className="w-3 h-3" />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Student Modal */}
      {showStudentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingStudent ? 'Edit Student' : 'Add New Student'}
              </h2>
              <button
                onClick={() => setShowStudentModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username *</label>
                <input
                  type="text"
                  value={studentForm.username || ''}
                  onChange={(e) => setStudentForm({ ...studentForm, username: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={studentForm.email || ''}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                <input
                  type="text"
                  value={studentForm.first_name || ''}
                  onChange={(e) => setStudentForm({ ...studentForm, first_name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">School *</label>
                <select
                  value={studentForm.school || ''}
                  onChange={(e) => setStudentForm({ ...studentForm, school: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select School</option>
                  <option value="School of Management">School of Management</option>
                  <option value="School of Computer Studies and Emerging Technology">School of Computer Studies and Emerging Technology</option>
                  <option value="School of Sports Studies">School of Sports Studies</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Program *</label>
                <select
                  value={studentForm.program || ''}
                  onChange={(e) => setStudentForm({ ...studentForm, program: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Program</option>
                  <option value="Bachelor of Business Administration">Bachelor of Business Administration</option>
                  <option value="Bachelor of Commerce">Bachelor of Commerce</option>
                  <option value="Bachelor of Science (Computer Science)">Bachelor of Science (Computer Science)</option>
                  <option value="Bachelor of Computer Application">Bachelor of Computer Application</option>
                  <option value="Bachelor of Science (Sports Management)">Bachelor of Science (Sports Management)</option>
                  <option value="Master of Science (Sports and Event Management)">Master of Science (Sports and Event Management)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Semester *</label>
                <select
                  value={studentForm.semester || 1}
                  onChange={(e) => setStudentForm({ ...studentForm, semester: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Enrollment Number *</label>
                <input
                  type="text"
                  value={studentForm.enrollment_number || ''}
                  onChange={(e) => setStudentForm({ ...studentForm, enrollment_number: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowStudentModal(false)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveStudent}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
              >
                {editingStudent ? 'Update Student' : 'Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Academic Modal */}
      {showAcademicModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingAcademicItem ? `Edit ${academicModalType}` : `Add New ${academicModalType}`}
              </h2>
              <button
                onClick={() => setShowAcademicModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              {academicModalType === 'school' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">School Name</label>
                    <input
                      type="text"
                      value={academicForm.name || ''}
                      onChange={(e) => setAcademicForm({ ...academicForm, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., management"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                    <input
                      type="text"
                      value={academicForm.displayName || ''}
                      onChange={(e) => setAcademicForm({ ...academicForm, displayName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., School of Management"
                    />
                  </div>
                </>
              )}

              {academicModalType === 'program' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Program Name</label>
                  <input
                    type="text"
                    value={academicForm.name || ''}
                    onChange={(e) => setAcademicForm({ ...academicForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., BBA"
                  />
                </div>
              )}

              {academicModalType === 'semester' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Semester Number</label>
                  <select
                    value={academicForm.number || 1}
                    onChange={(e) => setAcademicForm({ ...academicForm, number: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>Semester {num}</option>
                    ))}
                  </select>
                </div>
              )}

              {academicModalType === 'subject' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject Name</label>
                    <input
                      type="text"
                      value={academicForm.name || ''}
                      onChange={(e) => setAcademicForm({ ...academicForm, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Business Statistics"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Google Sheet URL</label>
                    <input
                      type="url"
                      value={academicForm.googleSheetUrl || ''}
                      onChange={(e) => setAcademicForm({ ...academicForm, googleSheetUrl: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://docs.google.com/spreadsheets/d/..."
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAcademicModal(false)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAcademicItem}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
              >
                {editingAcademicItem ? `Update ${academicModalType}` : `Add ${academicModalType}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Excel Uploader Modal */}
      {showExcelUploader && (
        <ExcelUploader
          onDataImported={handleExcelImport}
          onClose={() => setShowExcelUploader(false)}
        />
      )}

      {/* Data Persistence Information Modal */}
      {showDataPersistenceInfo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Data Persistence Information</h2>
              <button
                onClick={() => setShowDataPersistenceInfo(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Database className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Data Saved Successfully!</h3>
                    <p className="text-blue-700 mb-3">
                      Your student data has been processed and saved. A JSON file has been automatically downloaded to your computer.
                    </p>
                    <div className="bg-white border border-blue-200 rounded p-3">
                      <h4 className="font-semibold text-blue-800 mb-2">To make data permanent:</h4>
                      <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
                        <li>Find the downloaded file: <code className="bg-blue-100 px-1 rounded">transstadia-students-final.json</code></li>
                        <li>Replace the existing file in your project folder with this new file</li>
                        <li>Restart your application to load the updated data</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Note</h3>
                    <p className="text-yellow-700">
                      Data is temporarily stored in your browser. To make it permanent across sessions, 
                      please replace the JSON file as instructed above.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowDataPersistenceInfo(false)}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;