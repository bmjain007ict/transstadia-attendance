import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, Monitor, LogOut, User, BookOpen, ExternalLink, BarChart3, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Homepage: React.FC = () => {
  const { user, logout, changePassword } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Map full school names to keys used in subject/URL mappings
  const schoolKeyMap: Record<string, string> = {
    'School of Management': 'management',
    'School of Sports Studies': 'sports',
    'School of Computer Studies and Emerging Technology': 'computer-science',
    'School of Computer Science': 'computer-science' // Legacy name
  };

  // Helper function to get school key
  const getSchoolKey = (schoolName: string): string => {
    return schoolKeyMap[schoolName] || schoolName;
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }

    setIsChangingPassword(true);

    try {
      const success = await changePassword(currentPassword, newPassword);
      
      if (success) {
        setPasswordSuccess('Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setShowPasswordModal(false);
          setPasswordSuccess('');
        }, 2000);
      } else {
        setPasswordError('Current password is incorrect.');
      }
    } catch (error) {
      setPasswordError('An error occurred while changing password. Please try again.');
      console.error('Password change error:', error);
    } finally {
      setIsChangingPassword(false);
    }
  };

  const closePasswordModal = () => {
    setShowPasswordModal(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
    setPasswordSuccess('');
  };

  // Get subjects for the student's specific program and semester
  const getStudentSubjects = () => {
    // Debug logging
    console.log('User program:', user?.program);
    console.log('User school:', user?.school);
    console.log('User semester:', user?.semester);

    const subjectMap: Record<string, Record<string, Record<number, string[]>>> = {
      management: {
        'Bachelor of Business Administration': {
          2: [
            'Business Statistics',
            'Corporate & Mercantile Law',
            'Macro-Economics',
            'Financial Accounting - II',
            'Current Affairs',
            'Indian Constitution',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Introduction to Algorithms'
          ],
          4: [
            'Corporate Finance',
            'Organizational Behavior',
            'Strategic Management',
            'Indirect Taxation',
            'Digital Marketing & E-Commerce Fundamentals',
            'Computer Proficiency',
            'Professional English & Communication',
            'Indian Knowledge System',
            'Sports Policy, Governance and Law',
            'Introduction to Web Designing'
          ],
          6: [
            'Project Management',
            'Security Analysis & Portfolio Management',
            'Corporate Accounting',
            'Goods and Service Tax',
            'Brand Management',
            'Service Marketing',
            'People Analytics',
            'Performance Management',
            'Sports Analytics and Technology',
            'Introduction to Database Management System'
          ]
        },
        'Bachelor of Commerce': {
          2: [
            'Business Statistics',
            'Corporate & Mercantile Law',
            'Macro-Economics',
            'Financial Accounting - II',
            'Current Affairs',
            'Indian Constitution',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Introduction to Algorithms'
          ],
          6: [
            'Project Management',
            'Corporate Accounting',
            'Goods and Service Tax',
            'Merger & Acquisitions',
            'Security Analysis & Portfolio Management',
            'Service Marketing',
            'Introduction to Database Management System'
          ]
        }
      },
      sports: {
        'Bachelor of Science (Sports Management)': {
          2: [
            'Ethics and Contemporary Issues in Sports',
            'Introduction to Physical Education',
            'Sports Organization and Administration',
            'Introduction to Sports Science',
            'Sustainable Development Goal and Legacy Planning',
            'Professional Skills and Business Etiquette',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication'
          ],
          4: [
            'Economics of Gaming and Gambling',
            'Grassroot Sports',
            'Introduction to Sports Medicine',
            'Fan Engagement',
            'Role of EQ in Sports',
            'Challenges and Growth in Family Business',
            'Introduction to Web Designing',
            'Computer Proficiency',
            'Professional English & Communication',
            'Indian Knowledge System'
          ],
          6: [
            'Research Project',
            'Athlete Management in Sport & Business',
            'Data Analytics',
            'Sports Media',
            'Business Plan',
            'Introduction Database Management System'
          ]
        },
        'Master of Science (Sports and Event Management)': {
          2: [
            'Sports Business Management',
            'Sports Event Management and Planning',
            'Sports Law and Administration',
            'CSR in Sports',
            'Group Project II',
            'Sports Innovation and Entrepreneurship',
            'Professional Athlete Management'
          ],
          4: [
            'Sports Entrepreneurship',
            'Athlete Management and Business',
            'Sports Analytics',
            'Sportainment',
            'Sports Tourism',
            'Dissertation',
            'CSR in Sports',
            'Psychology for Wellness'
          ]
        }
      },
      'computer-science': {
        'Bachelor of Science (Computer Science)': {
          2: [
            'Mathematics-II',
            'Object Oriented programming using Java',
            'Fundamentals of Database Management System',
            'Data Structures and Algorithms Using C',
            'Environment, Sustainability & Climate Change',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Corporate Skills & Business Etiquettes',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication'
          ],
          4: [
            'Computer Architecture',
            'Object Oriented programming using Java',
            'Software Engineering',
            'Theory of Computation',
            'Deep Learning',
            'Family Business Challenges Management',
            'Computer Proficiency',
            'Professional English & Communication',
            'Indian Knowledge System'
          ],
          6: [
            'Major Project',
            'Introduction to Computer Vision',
            'Data Visualization with Power BI',
            'Sports Analytics and Technology',
            'Business Plan',
            'Cryptography and Network Security'
          ]
        },
        'Bachelor of Computer Application': {
          2: [
            'Mathematics-II',
            'Object Oriented Programming with C++',
            'Fundamentals of Database Management System',
            'Data Structures and Algorithms Using C',
            'Environment, Sustainability & Climate Change',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Corporate Skills & Business Etiquettes',
            'Computer Proficiency',
            'Professional English & Communication',
            'Foundation Course'
          ]
        }
      }
    };

    // Get subjects with fallback
    const school = user?.school as string;
    const schoolKey = getSchoolKey(school); // Map to key
    const program = user?.program?.trim() as string; // Trim whitespace from program name
    const semester = user?.semester as number;

    console.log('Looking for subjects:', { school, schoolKey, program, semester });
    
    const subjects = subjectMap[schoolKey]?.[program]?.[semester] || [];
    
    console.log('Found subjects:', subjects.length, subjects);
    
    return subjects;
  };

  // Get Google Sheets URL for each subject
  const getGoogleSheetUrl = (subjectName: string) => {
    const sheetUrls = {
      management: {
        'Bachelor of Business Administration': {
          2: {
            'Business Statistics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQltZCr17QoJjbpXuWg7mwsxs-1QONSTfhJkUT8RxB7XshlhS82-E09alLV9HaNiE2-6WDVmu2He_dR/pubhtml',
            'Corporate & Mercantile Law': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRaC322cPqAmOjGTt8ZShJV_NcvHPuHwzgz0vSpdr0I_CdF1SZkxkwmmddprZ-k_uLaEhPYOAZAMWao/pubhtml',
            'Macro-Economics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTxGLnQLQ_g_Y8Ytm7-erIWhp6eOXVGUgFy2CR_z-gFcXYNBidFp7XgBJLw57mYatAWxQRbE1mL_j9R/pubhtml',
            'Financial Accounting - II': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSt1NWeJgPMhJc97mL1HIo-3fwFwbybmQFI-82sFMtD7mt7HgZkp_AARAZRotmxgDwNYwjdW7_EiZQ5/pubhtml',
            'Current Affairs': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSx9T5OEvuoVRKSiK1OTLpxW9x-M2KFcWJzqRcINyQnBjp1ccBq1wKrTJvrfQ0KWDtqLoRF0n3ie3hl/pubhtml',
            'Indian Constitution': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTn9DJhWlKBhFutXSI5WMGb6_GP5jSyAmdLXRrbFtNh1H88MLM4j-oWBgvNErJP8-R9YXCGToqBj86o/pubhtml',
            'Foundation Course': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRP6UXE1quY0Pz4bhRPC4L2cKbSYO9JN-dVcMVsk8JXayj2DXCTiUrlLZUjPtPkBWBBZvlX-C2drH8K/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTk7QcmFyA0WGKfC-KPyFiFsqhLYwJIttlNADxpe6Aotcfcf6B_TPv006D7zRn46phr_kvufEQKTCwL/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQeQTrxu-E6NQ4ONxEkEQeVuDk4_j9NgAuWlupxhVyqWYIruUfN5Q-XQO80qSW6nDhMxEu5Cr7z_Zwa/pubhtml',
            'Basics of Anatomy, Kinesiology and Physiology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTmFOLU_bsXjW6kD4Mfbut4NTtuUNIf5wKl4kG9gC0zyxT4EGDhALIl5UFDzkBIRkekUgu1VIKwi28K/pubhtml',
            'Introduction to Algorithms': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRjPRWj3p_W74sJTpjrvby5QTLOUiU0EA9zL-jfbnoE8QS1Lo1i69c8n6hrP9HAvZHMDhbyuVu9vpL2/pubhtml'
          },
          4: {
            'Corporate Finance': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ3kqRmEudzecBNyGzPSvtq6jD_jgbKa9vk7tnbfFW2WnIFCmsUgkjVrYu1cNON0EfoVJv3EMZ6D36n/pubhtml',
            'Organizational Behavior': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR9xOu8pO96wvOP0mRhPgdavr_08cpiyUo0DFuHULwx6hZGyrifHc3oepv0mKf04tRk6zb33eeDUdx3/pubhtml',
            'Strategic Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQasvT7cBFF-ucKerAG6zYg6OzG6I9A3xoNYbPWXotpfSK5atgK4_XVxXKPM86_mMc7iKe8fqFne28A/pubhtml',
            'Indirect Taxation': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ4_FiG-N_uAc5N1mkWs7NOmqN_qAB3zQrLf8fjlLTf_wmC20Vw5JwSmKErsTZrxEvvDFtb8wxr3elN/pubhtml',
            'Digital Marketing & E-Commerce Fundamentals': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS2hzaLJgiHd8ZQbA0VKahuU5nmtfoGzYM1sTlJrjcs9aqmp68CiwxrtPMZcN3MM8ioNFqbu21ON3w4/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSSkxdcDbO9me0hOt_A4wH6JS_OeRmh6YbCux6KJiMejZCzJXirkpDSjH9WAI-e-1gHmj_KJ9uijidM/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTpbbVWPtJmpPdbzGT7Zw3O_nKlDrGSAsv69n9ryK752SFWP1laMZsosaCcloqTtN9rJaXloU1HsYVm/pubhtml',
            'Indian Knowledge System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRkwTeXXwLxgyyfRMvMDiff46r_6_kW3yIF4V40rggJTx_U7PLzrtMkiVX5S2dtvR5J3u882JecFwmx/pubhtml',
            'Sports Policy, Governance and Law': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRI9EXRVIhBuDANN7sMEO2Jr7WuAq4CWeBTL9aAyJpVn998AajEqJiLv7b6mqN9mflap8G46DDqlrHt/pubhtml',
            'Introduction to Web Designing': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSAMPatjEulaMj1BUzm7eySHP5qRijJwjA_PhfmP7KM2geWIyZFhRD42PjIYLF-ss0OHiiwqbYaR3IQ/pubhtml'
          },
          6: {
            'Project Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vReTlchC7KbjrmnN15V7nuP0UVIUsz6UIFj1Fymd7XeqMje-D6r-2tX9yxdYGRpwvYD-SgrLASaBx86/pubhtml',
            'Security Analysis & Portfolio Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSZ42Kondc-Pye6jNe8C_sCA1XfdpXnhMmrzj6IUWIJJnNpnuSwcHVG5PRH_vdQZ39KJjlUO4LPd0Ca/pubhtml',
            'Corporate Accounting': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQwjPbWCvIHBBsjk2IGtQUmh9ps6aApm7pzHRsW8AnxchzDsRQ2vvpMPufv8Dg5K7WytzAjJ_4_muD5/pubhtml',
            'Goods and Service Tax': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSxShQRUyeIBCzPihyPdcGSKIKNATBT5X5gi1u7gh4LsuX4_5_06zYjmPPSUTkkyMTE_h1y0vjcms1e/pubhtml',
            'Brand Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQxTBUzCVD8fzc_U8nDGvwLKJ1JfHaF20lH0FIsx2nfV6DUbQ851-b_HXOvABxGgkPzaAyTQqTPw7qH/pubhtml',
            'Service Marketing': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQRpwcWMM7RVe8MHCGYhHFDxcb0UrC3IkvMLaD8wnX1yXxqy91ddhlEo5iTeMuScjesewAVgq2vAAoT/pubhtml',
            'People Analytics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQfzb0PCpk6EJUB26wXbNrsBLMPTfQ1V3chjHqZx-r4fgUXQdc9cOnskycc1pMMOQgFJ-5XlVTy9jUI/pubhtml',
            'Performance Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQGNCefXgEoGIiEZN7zYJiUABonrXw9aaLOi7ThJ1PsAUGIt3qTNp_J3Pp9jzSIEi7cfJkn3nsK-K66/pubhtml',
            'Sports Analytics and Technology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSV7hh5FPSgtgepzMCWoe92gJ4VtP4jnO0n6VPgPGubUyUfFF0Tt0Oy3sztIkY69OM_gCyYGoyaU__x/pubhtml',
            'Introduction to Database Management System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6TMtoqRV1VArn8YpAIKE8TPs0MdiH40KLGyr5aK95YKs2V6_zIgmivkGJi1-9fpZLyAKbxvPRGl4l/pubhtml'
          }
        }
        // Add other programs and semesters as needed...
      }
      // Add other schools as needed...
    };

    return sheetUrls[getSchoolKey(user?.school as string) as keyof typeof sheetUrls]?.[user?.program?.trim() as string]?.[user?.semester as number]?.[subjectName] || 'https://docs.google.com/spreadsheets/create';
  };

  const subjects = getStudentSubjects();

  const getSchoolColor = () => {
    const colorMap = {
      management: 'from-blue-500 to-blue-600',
      sports: 'from-green-500 to-green-600',
      'computer-science': 'from-orange-500 to-orange-600'
    };
    return colorMap[getSchoolKey(user?.school as string) as keyof typeof colorMap] || 'from-gray-500 to-gray-600';
  };

  // Get cumulative attendance sheet URL
  const getCumulativeAttendanceUrl = () => {
    const cumulativeUrls = {
      management: {
        'Bachelor of Business Administration': {
          2: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ7AZpFmYf6YQQ4CfsRU0ZgE7I-111EdHhdhJ6SM8cXc-QT7gMhYqo8WZhnUx_EpAcbuMDQEWSSTG4y/pubhtml',
          4: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRIuW0cGrlJvqKsLzyW0HW6S2NQaOAHRL9Dt5023r5a6LbfY9Edcr10KczYGLBq03phgNE-G2JBbFkm/pubhtml',
          6: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRjxS91PJ377Bef4bWLOyM7IydGzjN0yuR9ygv_nfU96xcQZ0hpNRTGRvjzhW3EtfUhizRDl6adbM8M/pubhtml'
        },
        'Bachelor of Commerce': {
          2: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ7AZpFmYf6YQQ4CfsRU0ZgE7I-111EdHhdhJ6SM8cXc-QT7gMhYqo8WZhnUx_EpAcbuMDQEWSSTG4y/pubhtml',
          6: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT5vffwgZkyNQW19ea3M6GAmeZddm5dKVQ7hyv6b8Re2EUheTUqmf3ZkjxoIcdLUgdIDG3PeVsUaZc6/pubhtml'
        }
      },
      sports: {
        'Bachelor of Science (Sports Management)': {
          2: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSJEMArojDTUiU76xMyAhA3Osuwy2a2WY5hD6UpcKpzM6AGZoMXdZ-T6oZhzmqa-UGoLzRgVYtdqXR3/pubhtml',
          4: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRYoJ-IfiyFaZdr9OPbpbWKrTjOeZuRRdwUMarWwWEGafL-DNiaDRg493z_D1fZxdqVdIlksKGLl_fSh/pubhtml',
          6: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT-h2D3Jg125PoyeVI3_8_5Vf0jgseG7Lqdigsw5r73Gt7QfIROzLOGzJcwQnROv7ShjNBNuRcm-p1a/pubhtml'
        },
        'Master of Science (Sports and Event Management)': {
          2: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRV7FqB2RfrNnmI4Tp-9Yb-pwK7EdZNrfPTYiYxjhh9GoMuvIJ2IFesaGAK3R1929b-9e230cgp8qz4/pubhtml',
          4: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTmBm0zBXrBWR8lavsZYbgbKaJO_6ahcJvK3d4lHZq3cbcoZtpJckmG7f2bxW2vh23d55SDqZf1BD-v/pubhtml'
        }
      },
      'computer-science': {
        'Bachelor of Science (Computer Science)': {
          2: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRYAfPMSM1y2YM9C2YWKYHLqXivYITh4-Hn36EdoWyoMFHKoer6HLlRWrJUUuvuAVeqSrZBWJKCVxe0/pubhtml',
          4: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQhgQQet7Stb66smmh4WELxnIsrbT7kTVvtpreESDdwqyENSfGevi84ihZKWSYHYr7KmcVqMZ2KihYC/pubhtml',
          6: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQisqT-iyR7eyilhrkvr3MeWuHZxQjTXuuY5RYoPLNqeDz1z7PXTQ39edzoMvB93Lwt-Jms1mqot-PH/pubhtml'
        },
        'Bachelor of Computer Application': {
          2: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSk8M8aD8JV3LtTvhZPXgjSDBr5RmUSGgZsVcHGjtH6fIP5Z11lOZoHYXchZrBqBIWFqR9DmQJ0xLw4/pubhtml'
        }
      }
    };

    return cumulativeUrls[getSchoolKey(user?.school as string) as keyof typeof cumulativeUrls]?.[user?.program?.trim() as string]?.[user?.semester as number] || 'https://docs.google.com/spreadsheets/create';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Fully Responsive */}
      <header className="bg-white shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto justify-center sm:justify-start">
              <img 
                src="/WhatsApp Image 2025-06-19 at 16.44.47.jpeg" 
                alt="Transstadia University Logo" 
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
              />
              <div className="text-center sm:text-left">
                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-blue-800 leading-tight">
                  Online Attendance Tracking System
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-blue-600 mt-1">Transstadia University</p>
              </div>
            </div>
            
            {/* User Info and Actions - Responsive */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 md:gap-4 w-full sm:w-auto">
              <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg w-full sm:w-auto justify-center">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-blue-800 truncate max-w-[150px] sm:max-w-none">{user?.first_name} {user?.last_name}</p>
                  <p className="text-blue-600 truncate">{user?.program} - Sem {user?.semester}</p>
                  <p className="text-[10px] sm:text-xs text-blue-500 truncate">{user?.enrollment_number}</p>
                </div>
              </div>
              
              {/* Action Buttons - Responsive */}
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="flex items-center justify-center space-x-1 sm:space-x-2 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg transition-colors duration-200 text-xs sm:text-sm flex-1 sm:flex-none"
                >
                  <Lock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Change Password</span>
                  <span className="sm:hidden">Password</span>
                </button>
                
                <button
                  onClick={logout}
                  className="flex items-center justify-center space-x-1 sm:space-x-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition-colors duration-200 text-xs sm:text-sm flex-1 sm:flex-none"
                >
                  <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Fully Responsive */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-4">
            Welcome, {user?.first_name}!
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Your {user?.program} - Semester {user?.semester} Attendance Sheets
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-500 mt-2">
            Academic Year: {user?.academic_year || '2023-24'}
          </p>
        </div>

        {/* Debug Info - Remove in production */}
        {subjects.length === 0 && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Debug Info:</strong> Program: {user?.program}, School: {user?.school}, Semester: {user?.semester}
            </p>
          </div>
        )}

        {/* Attendance Sheets Grid - Fully Responsive */}
        {subjects.length > 0 ? (
          <>
            {/* Cumulative Attendance Button - Responsive */}
            <div className="mb-6 sm:mb-8 text-center">
              <a
                href={getCumulativeAttendanceUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transform transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                <div className={`bg-gradient-to-r ${getSchoolColor()} text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300`}>
                  <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                    <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-sm sm:text-base md:text-lg font-semibold">
                      View Cumulative Attendance - {user?.program} Semester {user?.semester}
                    </span>
                    <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
              </a>
            </div>

            {/* Subject Cards Grid - Fully Responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {subjects.map((subject, index) => (
                <a
                  key={index}
                  href={getGoogleSheetUrl(subject)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block transform transition-all duration-300 hover:scale-105"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
                    <div className={`bg-gradient-to-r ${getSchoolColor()} p-3 sm:p-4 text-white`}>
                      <div className="flex items-center justify-between mb-2">
                        <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                        <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                    </div>
                    
                    <div className="p-4 sm:p-5 md:p-6">
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 text-center mb-3 leading-tight min-h-[3rem] flex items-center justify-center">
                        {subject}
                      </h3>
                      <div className="text-center">
                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm">
                          Attendance Sheet
                        </span>
                      </div>
                    </div>
                    
                    <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6">
                      <div className={`bg-gradient-to-r ${getSchoolColor()} text-white text-center py-2 sm:py-3 rounded-lg font-semibold group-hover:shadow-lg transition-all duration-300 text-xs sm:text-sm md:text-base`}>
                        Open Attendance
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-8 sm:py-12">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 sm:p-8 max-w-md mx-auto">
              <AlertCircle className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-yellow-800 mb-2">No Subjects Found</h3>
              <p className="text-sm sm:text-base text-yellow-700 mb-4">
                No attendance sheets are available for {user?.program} Semester {user?.semester} yet.
              </p>
              <p className="text-xs sm:text-sm text-yellow-600">
                Please contact your administrator if you believe this is an error.
              </p>
            </div>
          </div>
        )}

        {/* Quick Info Card - Fully Responsive */}
        <div className="mt-8 sm:mt-10 md:mt-12 bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Your Academic Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                <h4 className="font-semibold text-blue-800 text-sm sm:text-base">Program</h4>
                <p className="text-blue-600 text-sm sm:text-base md:text-lg mt-1">{user?.program}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-3 sm:p-4">
                <h4 className="font-semibold text-green-800 text-sm sm:text-base">Semester</h4>
                <p className="text-green-600 text-sm sm:text-base md:text-lg mt-1">{user?.semester}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 sm:p-4">
                <h4 className="font-semibold text-purple-800 text-sm sm:text-base">Enrollment</h4>
                <p className="text-purple-600 text-xs sm:text-sm break-all">{user?.enrollment_number}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer - Fully Responsive */}
      <footer className="bg-gray-800 text-white mt-8 sm:mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
          <div className="text-center">
            <p className="text-base sm:text-lg font-semibold mb-2">Transstadia University</p>
            <p className="text-sm sm:text-base text-gray-400">Online Attendance Tracking System</p>
          </div>
        </div>
      </footer>

      {/* Password Change Modal - Fully Responsive */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Change Password</h2>
              <p className="text-sm sm:text-base text-gray-600">Enter your current password and choose a new one</p>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4 sm:space-y-6">
              {/* Current Password Field */}
              <div>
                <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Current Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  </div>
                  <input
                    id="currentPassword"
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="block w-full pl-9 sm:pl-10 pr-10 sm:pr-12 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter current password"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password Field */}
              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  </div>
                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="block w-full pl-9 sm:pl-10 pr-10 sm:pr-12 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter new password (min 6 characters)"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="block w-full pl-9 sm:pl-10 pr-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Confirm new password"
                    required
                  />
                </div>
              </div>

              {/* Error Message */}
              {passwordError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs sm:text-sm text-red-700">{passwordError}</p>
                  </div>
                </div>
              )}

              {/* Success Message */}
              {passwordSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs sm:text-sm text-green-700">{passwordSuccess}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
                <button
                  type="button"
                  onClick={closePasswordModal}
                  className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg transition-colors duration-200 text-sm sm:text-base font-medium"
                  disabled={isChangingPassword}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base font-medium flex items-center justify-center space-x-2"
                  disabled={isChangingPassword}
                >
                  {isChangingPassword ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Changing...</span>
                    </>
                  ) : (
                    <span>Change Password</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Homepage;