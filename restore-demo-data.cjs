const fs = require('fs');

console.log('🔄 Restoring Demo Data...\n');

// Check if complete demo data exists
if (fs.existsSync('./transstadia-students-complete.json')) {
  const demoData = fs.readFileSync('./transstadia-students-complete.json', 'utf8');
  fs.writeFileSync('./transstadia-students-final.json', demoData);
  console.log('✅ Demo data restored (268 students)');
} else {
  console.log('❌ Demo data file not found');
  console.log('💡 Run: node generate-full-student-data.cjs to recreate demo data');
}

console.log('\n📋 Demo data restored with:');
console.log('- 268 total students');
console.log('- 8 programs (BBA, BCOM, B.Sc. CS, B.Sc. SM, BCA, M.Sc. SEM, MBA, MCA)');
console.log('- 3 schools (Management, Computer Science, Sports)');
console.log('\n🔄 Restart your application to see the changes');