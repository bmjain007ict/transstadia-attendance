const fs = require('fs');

// Read existing student data
const existingStudents = JSON.parse(fs.readFileSync('./transstadia-students-final.json', 'utf8'));

// Programs and schools configuration
const programs = [
  { name: 'BBA', school: 'management', semesters: [2, 4, 6] },
  { name: 'BCOM', school: 'management', semesters: [2, 4, 6] },
  { name: 'B.Sc. CS', school: 'computer-science', semesters: [2, 4, 6] },
  { name: 'BCA', school: 'computer-science', semesters: [2, 4, 6] },
  { name: 'B.Sc. SM', school: 'sports', semesters: [2, 4, 6] },
  { name: 'M.Sc. SEM', school: 'sports', semesters: [2, 4] },
  { name: 'MBA', school: 'management', semesters: [2, 4] },
  { name: 'MCA', school: 'computer-science', semesters: [2, 4] }
];

// Sample first names and last names
const firstNames = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan',
  'Shaurya', 'Atharv', 'Advik', 'Pranav', 'Vivek', 'Rudra', 'Shlok', 'Kian', 'Aryan', 'Kabir',
  'Ananya', 'Diya', 'Priya', 'Kavya', 'Aanya', 'Ira', 'Pihu', 'Riya', 'Anvi', 'Vanya',
  'Saanvi', 'Myra', 'Anika', 'Navya', 'Disha', 'Tara', 'Khushi', 'Kiara', 'Aadhya', 'Avni',
  'Raj', 'Dev', 'Om', 'Yash', 'Rohan', 'Karan', 'Harsh', 'Neel', 'Dhruv', 'Parth',
  'Shreya', 'Pooja', 'Neha', 'Sakshi', 'Mansi', 'Priyanka', 'Divya', 'Sneha', 'Ritika', 'Simran'
];

const lastNames = [
  'Sharma', 'Patel', 'Singh', 'Kumar', 'Gupta', 'Agarwal', 'Jain', 'Bansal', 'Mittal', 'Garg',
  'Shah', 'Mehta', 'Joshi', 'Desai', 'Modi', 'Thakkar', 'Pandya', 'Parmar', 'Amin', 'Dave',
  'Trivedi', 'Bhatt', 'Vyas', 'Shukla', 'Tiwari', 'Mishra', 'Pandey', 'Yadav', 'Verma', 'Sinha',
  'Reddy', 'Rao', 'Nair', 'Menon', 'Iyer', 'Krishnan', 'Pillai', 'Varma', 'Bhat', 'Kamath',
  'Chopra', 'Malhotra', 'Kapoor', 'Arora', 'Sethi', 'Khanna', 'Bhatia', 'Aggarwal', 'Jindal', 'Goyal'
];

// Cities in Gujarat
const cities = [
  'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Anand',
  'Bharuch', 'Vapi', 'Navsari', 'Morbi', 'Mehsana', 'Surendranagar', 'Gandhidham', 'Patan'
];

// Academic years
const academicYears = ['2021-22', '2022-23', '2023-24', '2024-25'];

// Generate additional students to reach 268 total
const targetTotal = 268;
const additionalStudentsNeeded = targetTotal - existingStudents.length;

console.log(`Existing students: ${existingStudents.length}`);
console.log(`Additional students needed: ${additionalStudentsNeeded}`);

const allStudents = [...existingStudents];

// Generate additional students
for (let i = 0; i < additionalStudentsNeeded; i++) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const program = programs[Math.floor(Math.random() * programs.length)];
  const semester = program.semesters[Math.floor(Math.random() * program.semesters.length)];
  const academicYear = academicYears[Math.floor(Math.random() * academicYears.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  
  const studentNumber = existingStudents.length + i + 1;
  const username = `${firstName.toLowerCase()}${lastName.toLowerCase()}${studentNumber}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${studentNumber}@tsuniv.edu.in`;
  
  // Generate enrollment number based on program and year
  let enrollmentPrefix = '';
  switch (program.name) {
    case 'BBA':
      enrollmentPrefix = 'TSU-23/02/02/';
      break;
    case 'BCOM':
      enrollmentPrefix = 'TSU-23/02/01/';
      break;
    case 'B.Sc. CS':
      enrollmentPrefix = 'TSU-23/01/01/';
      break;
    case 'BCA':
      enrollmentPrefix = 'TU2534011';
      break;
    case 'B.Sc. SM':
      enrollmentPrefix = 'TSU-23/03/01/';
      break;
    case 'M.Sc. SEM':
      enrollmentPrefix = 'TSU-24/03/02/';
      break;
    case 'MBA':
      enrollmentPrefix = 'TSU-24/02/03/';
      break;
    case 'MCA':
      enrollmentPrefix = 'TSU-24/01/02/';
      break;
  }
  
  const enrollmentNumber = enrollmentPrefix + String(studentNumber).padStart(3, '0');
  
  const newStudent = {
    username: username,
    password: 'TU@12345',
    first_name: firstName,
    last_name: lastName,
    email: email,
    phone: `98765${String(43000 + studentNumber).slice(-5)}`,
    program: program.name,
    school: program.school,
    semester: semester,
    academic_year: academicYear,
    enrollment_number: enrollmentNumber,
    date_of_birth: '2003-01-15',
    gender: Math.random() > 0.6 ? 'Female' : 'Male',
    address: `${city}, Gujarat`,
    guardian_name: `${firstName} Guardian`,
    guardian_phone: `98765${String(44000 + studentNumber).slice(-5)}`
  };
  
  allStudents.push(newStudent);
}

// Write the complete dataset
fs.writeFileSync('./transstadia-students-complete.json', JSON.stringify(allStudents, null, 2));

console.log(`\n✅ Generated complete student dataset:`);
console.log(`📊 Total students: ${allStudents.length}`);

// Show distribution by program
const programDistribution = {};
allStudents.forEach(student => {
  programDistribution[student.program] = (programDistribution[student.program] || 0) + 1;
});

console.log('\n📋 Program Distribution:');
Object.entries(programDistribution).forEach(([program, count]) => {
  console.log(`   ${program}: ${count} students`);
});

// Show distribution by school
const schoolDistribution = {};
allStudents.forEach(student => {
  schoolDistribution[student.school] = (schoolDistribution[student.school] || 0) + 1;
});

console.log('\n🏫 School Distribution:');
Object.entries(schoolDistribution).forEach(([school, count]) => {
  console.log(`   ${school}: ${count} students`);
});

console.log('\n🎯 File saved as: transstadia-students-complete.json');
console.log('📝 You can now replace the existing JSON file with this complete dataset.');