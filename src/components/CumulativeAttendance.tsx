import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, BarChart3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const CumulativeAttendance: React.FC = () => {
  const { user } = useAuth();

  // Redirect to login if no user
  if (!user) {
    return <div>Please log in to view attendance.</div>;
  }

  const schoolColors = {
    management: 'blue',
    sports: 'green',
    'computer-science': 'orange'
  };

  const color = schoolColors[user.school as keyof typeof schoolColors];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
    };
    return colorMap[color as keyof typeof colorMap];
  };

  // Program-specific Google Sheets URLs for cumulative attendance
  const getCumulativeAttendanceSheetUrl = () => {
    const sheetUrls = {
      management: {
        bba: {
          'semester-2': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ7AZpFmYf6YQQ4CfsRU0ZgE7I-111EdHhdhJ6SM8cXc-QT7gMhYqo8WZhnUx_EpAcbuMDQEWSSTG4y/pubhtml',
          'semester-4': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRIuW0cGrlJvqKsLzyW0HW6S2NQaOAHRL9Dt5023r5a6LbfY9Edcr10KczYGLBq03phgNE-G2JBbFkm/pubhtml',
          'semester-6': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRjxS91PJ377Bef4bWLOyM7IydGzjN0yuR9ygv_nfU96xcQZ0hpNRTGRvjzhW3EtfUhizRDl6adbM8M/pubhtml'
        },
        bcom: {
          'semester-2': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ7AZpFmYf6YQQ4CfsRU0ZgE7I-111EdHhdhJ6SM8cXc-QT7gMhYqo8WZhnUx_EpAcbuMDQEWSSTG4y/pubhtml',
          'semester-4': 'https://docs.google.com/spreadsheets/d/BCOM_SEM4_CUMULATIVE_SHEET_ID/edit',
          'semester-6': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT5vffwgZkyNQW19ea3M6GAmeZddm5dKVQ7hyv6b8Re2EUheTUqmf3ZkjxoIcdLUgdIDG3PeVsUaZc6/pubhtml'
        }
      },
      sports: {
        'bsc-sm': {
          'semester-2': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSJEMArojDTUiU76xMyAhA3Osuwy2a2WY5hD6UpcKpzM6AGZoMXdZ-T6oZhzmqa-UGoLzRgVYtdqXR3/pubhtml',
          'semester-4': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRYoJ-IfiyFaZdr9OPbpbWKrTjOeZRRdwUMarWwWEGafL-DNiaDRg493z_D1fZxdqVdIlksKGLl_fSh/pubhtml',
          'semester-6': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT-h2D3Jg125PoyeVI3_8_5Vf0jgseG7Lqdigsw5r73Gt7QfIROzLOGzJcwQnROv7ShjNBNuRcm-p1a/pubhtml'
        },
        'msc-sem': {
          'semester-2': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRV7FqB2RfrNnmI4Tp-9Yb-pwK7EdZNrfPTYiYxjhh9GoMuvIJ2IFesaGAK3R1929b-9e230cgp8qz4/pubhtml',
          'semester-4': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTmBm0zBXrBWR8lavsZYbgbKaJO_6ahcJvK3d4lHZq3cbcoZtpJckmG7f2bxW2vh23d55SDqZf1BD-v/pubhtml',
        }
      },
      'computer-science': {
        'bsc-cs': {
          'semester-2': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRYAfPMSM1y2YM9C2YWKYHLqXivYITh4-Hn36EdoWyoMFHKoer6HLlRWrJUUuvuAVeqSrZBWJKCVxe0/pubhtml',
          'semester-4': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQhgQQet7Stb66smmh4WELxnIsrbT7kTVvtpreESDdwqyENSfGevi84ihZKWSYHYr7KmcVqMZ2KihYC/pubhtml',
          'semester-6': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQisqT-iyR7eyilhrkvr3MeWuHZxQjTXuuY5RYoPLNqeDz1z7PXTQ39edzoMvB93Lwt-Jms1mqot-PH/pubhtml'
        },
        bca: {
          'semester-2': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSk8M8aD8JV3LtTvhZPXgjSDBr5RmUSGgZsVcHGjtH6fIP5Z11lOZoHYXchZrBqBIWFqR9DmQJ0xLw4/pubhtml',
        }
      }
    };

    return sheetUrls[schoolId as keyof typeof sheetUrls]?.[programId as string]?.[semester as string] || 'https://docs.google.com/spreadsheets/create';
  };

  const cumulativeAttendanceSheetUrl = getCumulativeAttendanceSheetUrl();

  // Get program details for display
  const getProgramDetails = () => {
    const programNames = {
      bba: 'BBA (Bachelor of Business Administration)',
      bcom: 'BCOM (Bachelor of Commerce)',
      'bsc-sm': 'B.Sc. SM (Bachelor of Science in Sports Management)',
      'msc-sem': 'M.Sc. SEM (Master of Science in Sports & Event Management)',
      'bsc-cs': 'B.Sc. CS (Bachelor of Science in Computer Science)',
      bca: 'BCA (Bachelor of Computer Applications)'
    };
    return programNames[programId as keyof typeof programNames] || programId;
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link 
              to={`/school/${schoolId}/${programId}/${semester}`}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back to Subjects
            </Link>
          </div>
          <div className="text-center mt-4">
            <h1 className="text-3xl font-bold text-gray-800 capitalize">
              Cumulative Attendance
            </h1>
            <p className="text-gray-600 mt-2">{getProgramDetails()} - {semester?.replace('-', ' ')}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="mb-8">
            <div className={`bg-gradient-to-r ${getColorClasses(color)} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`}>
              <BarChart3 className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {getProgramDetails()}
            </h2>
            <p className="text-lg text-gray-700 mb-4 capitalize">
              {semester?.replace('-', ' ')} - Cumulative Attendance
            </p>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Click the button below to access your program-specific attendance tracking sheet. 
              This Google Sheet contains all your attendance data, analytics, and progress tracking 
              for {getProgramDetails()} - {semester?.replace('-', ' ')}.
            </p>
          </div>

          <a
            href={cumulativeAttendanceSheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-block transform transition-all duration-300 hover:scale-105"
          >
            <div className={`bg-gradient-to-r ${getColorClasses(color)} text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300`}>
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-6 h-6" />
                <span className="text-lg font-semibold">Open Cumulative Attendance Sheet</span>
                <ExternalLink className="w-5 h-5" />
              </div>
            </div>
          </a>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">What you'll find in the sheet:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Complete attendance records for all subjects</li>
              <li>• Attendance percentage calculations</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CumulativeAttendance;