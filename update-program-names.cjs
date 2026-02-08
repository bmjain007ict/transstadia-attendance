const fs = require('fs');

console.log('🔄 Updating Program Names in Student Data...\n');

// Read the current student data
const studentData = JSON.parse(fs.readFileSync('./transstadia-students-final.json', 'utf8'));

// Program name mapping
const programMapping = {
  'BBA': 'Bachelor of Business Administration',
  'BCOM': 'Bachelor of Commerce',
  'B.Sc. CS': 'Bachelor of Science (Computer Science)',
  'B.Sc. SM': 'Bachelor of Science (Sports Management)',
  'BCA': 'Bachelor of Computer Application',
  'M.Sc. SEM': 'Master of Science (Sports and Event Management)',
  'MBA': 'MBA',
  'MCA': 'MCA'
};

// Update each student's program name
const updatedStudentData = studentData.map(student => {
  if (programMapping[student.program]) {
    return {
      ...student,
      program: programMapping[student.program]
    };
  }
  return student;
});

// Create backup
const backupFileName = `backup-students-before-program-update-${new Date().toISOString().split('T')[0]}.json`;
fs.writeFileSync(backupFileName, JSON.stringify(studentData, null, 2));
console.log(`✅ Backup created: ${backupFileName}`);

// Write updated data
fs.writeFileSync('./transstadia-students-final.json', JSON.stringify(updatedStudentData, null, 2));

console.log('✅ Updated program names in student data');
console.log('\n📊 Program Updates:');
Object.entries(programMapping).forEach(([old, newName]) => {
  const count = updatedStudentData.filter(s => s.program === newName).length;
  if (count > 0) {
    console.log(`   ${old} → ${newName} (${count} students)`);
  }
});

console.log('\n🎯 Next Steps:');
console.log('1. Restart your application');
console.log('2. All students will now use the new program names');
console.log('3. Admin dashboard filters and forms will show updated names');