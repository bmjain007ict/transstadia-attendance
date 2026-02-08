import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';

const ProgramPage: React.FC = () => {
  const { schoolId, programId } = useParams<{ schoolId: string; programId: string }>();

  const programData = {
    bba: { name: 'BBA', fullName: 'Bachelor of Business Administration' },
    bcom: { name: 'BCOM', fullName: 'Bachelor of Commerce' },
    'bsc-sm': { name: 'B.Sc. SM', fullName: 'Bachelor of Science in Sports Management' },
    'msc-sem': { name: 'M.Sc. SEM', fullName: 'Master of Science in Sports & Event Management' },
    'bsc-cs': { name: 'B.Sc. CS', fullName: 'Bachelor of Science in Computer Science' },
    bca: { name: 'BCA', fullName: 'Bachelor of Computer Applications' }
  };

  const schoolColors = {
    management: 'blue',
    sports: 'green',
    'computer-science': 'orange'
  };

  const program = programData[programId as keyof typeof programData];
  const color = schoolColors[schoolId as keyof typeof schoolColors];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
    };
    return colorMap[color as keyof typeof colorMap];
  };

  const getSemesters = () => {
    if (programId === 'bca') {
      return [
        { 
          number: 2, 
          name: 'Semester 2'
        }
      ];
    } else if (programId === 'msc-sem') {
      return [
        { 
          number: 2, 
          name: 'Semester 2'
        },
        { 
          number: 4, 
          name: 'Semester 4'
        }
      ];
    } else {
      return [
        { 
          number: 2, 
          name: 'Semester 2'
        },
        { 
          number: 4, 
          name: 'Semester 4'
        },
        { 
          number: 6, 
          name: 'Semester 6'
        }
      ];
    }
  };

  const semesters = getSemesters();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link 
              to={`/school/${schoolId}`}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back to School
            </Link>
          </div>
          <div className="text-center mt-4">
            <h1 className="text-3xl font-bold text-gray-800">{program?.name}</h1>
            <p className="text-gray-600 mt-2">{program?.fullName}</p>
            <p className="text-sm text-gray-500 mt-1">Select a semester to view subjects</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {semesters.map((semester) => (
            <Link
              key={semester.number}
              to={`/school/${schoolId}/${programId}/semester-${semester.number}`}
              className="group block transform transition-all duration-300 hover:scale-105"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className={`bg-gradient-to-r ${getColorClasses(color)} p-6 text-white`}>
                  <div className="flex items-center justify-center mb-3">
                    <Calendar className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-center">
                    {semester.name}
                  </h3>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 text-center text-sm leading-relaxed">
                    {semester.description}
                  </p>
                  <div className="mt-4 text-center">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      
                    </span>
                  </div>
                </div>
                
                <div className="px-6 pb-6">
                  <div className={`bg-gradient-to-r ${getColorClasses(color)} text-white text-center py-2 rounded-lg font-semibold group-hover:shadow-lg transition-all duration-300`}>
                    View Subjects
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

export default ProgramPage;