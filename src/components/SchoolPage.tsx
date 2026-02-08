import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';

const SchoolPage: React.FC = () => {
  const { schoolId } = useParams<{ schoolId: string }>();

  const schoolData = {
    management: {
      name: 'School of Management',
      color: 'blue',
      programs: [
        { id: 'bba', name: 'BBA', fullName: 'Bachelor of Business Administration' },
        { id: 'bcom', name: 'BCOM', fullName: 'Bachelor of Commerce' }
      ]
    },
    sports: {
      name: 'School of Sports Studies',
      color: 'green',
      programs: [
        { id: 'bsc-sm', name: 'B.Sc. SM', fullName: 'Bachelor of Science in Sports Management' },
        { id: 'msc-sem', name: 'M.Sc. SEM', fullName: 'Master of Science in Sports & Event Management' }
      ]
    },
    'computer-science': {
      name: 'School of Computer Science and Emerging Technology',
      color: 'orange',
      programs: [
        { id: 'bsc-cs', name: 'B.Sc. CS', fullName: 'Bachelor of Science in Computer Science' },
        { id: 'bca', name: 'BCA', fullName: 'Bachelor of Computer Applications' }
      ]
    }
  };

  const school = schoolData[schoolId as keyof typeof schoolData];

  if (!school) {
    return <div className="min-h-screen flex items-center justify-center">School not found</div>;
  }

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link 
              to="/"
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back to Home
            </Link>
          </div>
          <div className="text-center mt-4">
            <h1 className="text-3xl font-bold text-gray-800">{school.name}</h1>
            <p className="text-gray-600 mt-2">Select your program to continue</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {school.programs.map((program) => (
            <Link
              key={program.id}
              to={`/school/${schoolId}/${program.id}`}
              className="group block transform transition-all duration-300 hover:scale-105"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className={`bg-gradient-to-r ${getColorClasses(school.color)} p-8 text-white`}>
                  <div className="flex items-center justify-center mb-4">
                    <BookOpen className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-2">
                    {program.name}
                  </h3>
                  <p className="text-center text-white/90">
                    {program.fullName}
                  </p>
                </div>
                
                <div className="p-6">
                  <div className="text-center mb-4">
                    <p className="text-gray-600 mb-4">Available Semesters:</p>
                    <div className="flex justify-center space-x-3">
                      {(program.id === 'bca' ? [2] :
                       program.id === 'msc-sem' ? [2, 4] :
                       [2, 4, 6]).map((sem) => (
                        <span
                          key={sem}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium"
                        >
                          Semester {sem}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="px-6 pb-6">
                  <div className={`bg-gradient-to-r ${getColorClasses(school.color)} text-white text-center py-3 rounded-lg font-semibold group-hover:shadow-lg transition-all duration-300`}>
                    Select Program
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SchoolPage;