#!/usr/bin/env node

// Simple Node.js script to save student data to JSON file
// This can be called from the frontend to persist data

const fs = require('fs');
const path = require('path');

// Function to save student data
function saveStudentData(studentsData) {
  try {
    // Create backup of existing data
    const existingData = fs.existsSync('./transstadia-students-final.json') 
      ? fs.readFileSync('./transstadia-students-final.json', 'utf8')
      : '[]';
    
    const backupFileName = `backup-students-${new Date().toISOString().split('T')[0]}-${Date.now()}.json`;
    fs.writeFileSync(backupFileName, existingData);
    
    // Save new data
    fs.writeFileSync('./transstadia-students-final.json', JSON.stringify(studentsData, null, 2));
    
    console.log(`✅ Student data saved successfully!`);
    console.log(`📁 Backup created: ${backupFileName}`);
    console.log(`👥 Total students: ${studentsData.length}`);
    
    return { success: true, backup: backupFileName, count: studentsData.length };
  } catch (error) {
    console.error('❌ Error saving student data:', error);
    return { success: false, error: error.message };
  }
}

// If called directly from command line
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.log('Usage: node save-student-data.cjs <json-data>');
    console.log('Or pipe JSON data: echo \'[...]\' | node save-student-data.cjs');
    process.exit(1);
  }
  
  let jsonData;
  if (args[0]) {
    jsonData = args[0];
  } else {
    // Read from stdin
    let input = '';
    process.stdin.on('data', chunk => input += chunk);
    process.stdin.on('end', () => {
      try {
        const studentsData = JSON.parse(input);
        const result = saveStudentData(studentsData);
        process.exit(result.success ? 0 : 1);
      } catch (error) {
        console.error('❌ Invalid JSON data:', error.message);
        process.exit(1);
      }
    });
    return;
  }
  
  try {
    const studentsData = JSON.parse(jsonData);
    const result = saveStudentData(studentsData);
    process.exit(result.success ? 0 : 1);
  } catch (error) {
    console.error('❌ Invalid JSON data:', error.message);
    process.exit(1);
  }
}

module.exports = { saveStudentData };