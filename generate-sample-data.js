// Sample data generator for 250 students
// Run with: node generate-sample-data.js

const fs = require('fs');

// Sample names
const firstNames = {
  male: ['Aarav', 'Arjun', 'Aditya', 'Karan', 'Rohit', 'Varun', 'Nikhil', 'Ravi', 'Amit', 'Suresh', 'Vikram', 'Mohan', 'Deepak', 'Rajiv', 'Ashok', 'Manoj', 'Santosh', 'Venkat', 'Sunil', 'Rajesh'],
  female: ['Ananya', 'Priya', 'Sneha', 'Kavya', 'Riya', 'Pooja', 'Aarti', 'Neha', 'Sonia', 'Meera', 'Divya', 'Shreya', 'Nisha', 'Rekha', 'Sunita', 'Geeta', 'Seema', 'Kiran', 'Usha', 'Vandana']
};

const lastNames = ['Sharma', 'Patel', 'Singh', 'Gupta', 'Kumar', 'Reddy', 'Joshi', 'Nair', 'Mehta', 'Chopra', 'Agarwal', 'Verma', 'Pandey', 'Shah', 'Desai', 'Rao', 'Iyer', 'Bansal', 'Malhotra', 'Saxena'];

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri', 'Patna', 'Vadodara'];

const states = ['Maharashtra', 'Gujarat', 'Delhi', 'Karnataka', 'Telangana', 'Tamil Nadu', 'West Bengal', 'Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh', 'Andhra Pradesh', 'Bihar'];

// Program configurations
const programs = {
  management: {
    BBA: { semesters: 6, count: 60 },
    BCOM: { semesters: 6, count: 50 }
  },
  'computer-science': {
    'B.Sc. CS': { semesters: 6, count: 70 },
    'BCA': { semesters: 6, count: 40 }
  },
  sports: {
    'B.Sc. SM': { semesters: 6, count: 20 },
    'M.Sc. SEM': { semesters: 4, count: 10 }
  }
};

function generateRandomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generatePhone() {
  return '98765' + Math.floor(Math.random() * 100000).toString().padStart(5, '0');
}

function generateStudents() {
  const students = [];
  let studentCounter = 1;

  for (const [school, schoolPrograms] of Object.entries(programs)) {
    for (const [program, config] of Object.entries(schoolPrograms)) {
      for (let i = 1; i <= config.count; i++) {
        const gender = Math.random() > 0.6 ? 'Female' : 'Male';
        const firstName = firstNames[gender.toLowerCase()][Math.floor(Math.random() * firstNames[gender.toLowerCase()].length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const city = cities[Math.floor(Math.random() * cities.length)];
        const state = states[Math.floor(Math.random() * states.length)];
        
        // Generate semester (weighted towards lower semesters)
        const semesterWeights = [0.3, 0.25, 0.2, 0.15, 0.1]; // Higher probability for lower semesters
        let semester = 1;
        const rand = Math.random();
        let cumulative = 0;
        for (let s = 0; s < Math.min(semesterWeights.length, config.semesters); s++) {
          cumulative += semesterWeights[s];
          if (rand <= cumulative) {
            semester = s + 1;
            break;
          }
        }
        if (semester > config.semesters) semester = config.semesters;

        // Generate academic year based on semester
        const currentYear = 2024;
        let academicYear;
        if (semester <= 2) {
          academicYear = `${currentYear}-${(currentYear + 1).toString().slice(-2)}`;
        } else if (semester <= 4) {
          academicYear = `${currentYear - 1}-${currentYear.toString().slice(-2)}`;
        } else {
          academicYear = `${currentYear - 2}-${(currentYear - 1).toString().slice(-2)}`;
        }

        // Generate birth date based on program level
        const isPostgrad = program.startsWith('M.');
        const birthYear = isPostgrad ? 
          Math.floor(Math.random() * 3) + 2000 : // 2000-2002 for postgrad
          Math.floor(Math.random() * 2) + 2004;  // 2004-2005 for undergrad
        
        const birthDate = generateRandomDate(
          new Date(birthYear, 0, 1),
          new Date(birthYear, 11, 31)
        );

        // Generate enrollment number
        const schoolCode = {
          'management': 'MAN',
          'computer-science': 'CS',
          'sports': 'SPT'
        }[school];
        
        const programCode = {
          'BBA': 'BBA',
          'BCOM': 'BCOM',
          'B.Sc. CS': 'BSC',
          'BCA': 'BCA',
          'B.Sc. SM': 'BSC',
          'M.Sc. SEM': 'MSC'
        }[program];

        const enrollmentNumber = `TU/${schoolCode}/${programCode}/${i.toString().padStart(3, '0')}`;
        
        // Generate username
        const username = `${programCode}${i.toString().padStart(3, '0')}`;
        
        const student = {
          username,
          password: 'pass123',
          first_name: firstName,
          last_name: lastName,
          email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@transstadia.edu`,
          phone: generatePhone(),
          program,
          school,
          semester,
          academic_year: academicYear,
          enrollment_number: enrollmentNumber,
          date_of_birth: birthDate.toISOString().split('T')[0],
          gender,
          address: `${city}, ${state}`,
          guardian_name: `${firstNames.male[Math.floor(Math.random() * firstNames.male.length)]} ${lastName}`,
          guardian_phone: generatePhone()
        };

        students.push(student);
        studentCounter++;
      }
    }
  }

  return students;
}

// Generate SQL insert statements
function generateSQL(students) {
  let sql = `-- Insert 250 students data\nINSERT INTO students (\n    username, password, first_name, last_name, email, phone,\n    program, school, semester, academic_year, enrollment_number,\n    date_of_birth, gender, address, guardian_name, guardian_phone\n) VALUES\n`;

  const values = students.map(student => {
    return `('${student.username}', '${student.password}', '${student.first_name}', '${student.last_name}', '${student.email}', '${student.phone}', '${student.program}', '${student.school}', ${student.semester}, '${student.academic_year}', '${student.enrollment_number}', '${student.date_of_birth}', '${student.gender}', '${student.address}', '${student.guardian_name}', '${student.guardian_phone}')`;
  });

  sql += values.join(',\n') + ';';
  return sql;
}

// Generate and save data
const students = generateStudents();
console.log(`Generated ${students.length} students`);

// Save as JSON
fs.writeFileSync('students-data.json', JSON.stringify(students, null, 2));

// Save as SQL
const sqlContent = generateSQL(students);
fs.writeFileSync('students-insert.sql', sqlContent);

// Save as CSV
const csvHeader = 'Username,Password,FirstName,LastName,Email,Phone,Program,School,Semester,AcademicYear,EnrollmentNumber,DateOfBirth,Gender,Address,GuardianName,GuardianPhone\n';
const csvContent = csvHeader + students.map(s => 
  `${s.username},${s.password},${s.first_name},${s.last_name},${s.email},${s.phone},${s.program},${s.school},${s.semester},${s.academic_year},${s.enrollment_number},${s.date_of_birth},${s.gender},"${s.address}",${s.guardian_name},${s.guardian_phone}`
).join('\n');
fs.writeFileSync('students-data.csv', csvContent);

console.log('Files generated:');
console.log('- students-data.json (JSON format)');
console.log('- students-insert.sql (SQL insert statements)');
console.log('- students-data.csv (CSV format)');

// Print summary
const summary = {};
for (const student of students) {
  const key = `${student.school}-${student.program}`;
  if (!summary[key]) summary[key] = 0;
  summary[key]++;
}

console.log('\nStudent distribution:');
for (const [key, count] of Object.entries(summary)) {
  console.log(`${key}: ${count} students`);
}