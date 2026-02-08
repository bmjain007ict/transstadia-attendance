const fs = require('fs');

console.log('🧹 Clearing Demo Data...\n');

// Create empty student array
const emptyStudentData = [];

// Backup current data
const currentData = fs.readFileSync('./transstadia-students-final.json', 'utf8');
const backupFileName = `backup-students-${new Date().toISOString().split('T')[0]}.json`;
fs.writeFileSync(backupFileName, currentData);
console.log(`✅ Backup created: ${backupFileName}`);

// Clear the main data file
fs.writeFileSync('./transstadia-students-final.json', JSON.stringify(emptyStudentData, null, 2));
console.log('✅ Demo data cleared from transstadia-students-final.json');

console.log('\n📋 Next Steps:');
console.log('1. Restart your application');
console.log('2. Login as admin');
console.log('3. Use "Import Excel" to add your actual student data');
console.log('4. Or manually add students using "Add Student" button');
console.log('\n💡 Your demo data is safely backed up in:', backupFileName);