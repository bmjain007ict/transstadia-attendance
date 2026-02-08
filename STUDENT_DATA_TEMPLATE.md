# Student Data Template

Please provide your 250 students' data in the following format. I'll then generate the complete SQL insert statements.

## Required Information for Each Student:

1. **Username** (unique login ID)
2. **Password** (default or individual)
3. **First Name**
4. **Last Name** 
5. **Email** (university email)
6. **Phone Number**
7. **Program** (BBA, BCOM, B.Sc. CS, BCA, B.Sc. SM, M.Sc. SEM)
8. **School** (management, computer-science, sports)
9. **Current Semester** (1-8)
10. **Academic Year** (e.g., "2024-25", "2023-24")
11. **Enrollment Number** (unique ID)
12. **Date of Birth** (YYYY-MM-DD)
13. **Gender** (Male/Female/Other)
14. **Address**
15. **Guardian Name**
16. **Guardian Phone**

## Data Format Options:

### Option 1: Excel/CSV Format
You can provide data in Excel or CSV with these column headers:
```
Username, Password, FirstName, LastName, Email, Phone, Program, School, Semester, AcademicYear, EnrollmentNumber, DateOfBirth, Gender, Address, GuardianName, GuardianPhone
```

### Option 2: JSON Format
```json
[
  {
    "username": "BBA001",
    "password": "pass123",
    "first_name": "Aarav",
    "last_name": "Sharma",
    "email": "aarav.sharma@transstadia.edu",
    "phone": "9876543210",
    "program": "BBA",
    "school": "management",
    "semester": 1,
    "academic_year": "2024-25",
    "enrollment_number": "TU/MAN/BBA/001",
    "date_of_birth": "2005-03-15",
    "gender": "Male",
    "address": "Mumbai, Maharashtra",
    "guardian_name": "Rajesh Sharma",
    "guardian_phone": "9876543211"
  }
]
```

### Option 3: Simple Text Format
```
BBA001 | pass123 | Aarav | Sharma | aarav.sharma@transstadia.edu | 9876543210 | BBA | management | 1 | 2024-25 | TU/MAN/BBA/001 | 2005-03-15 | Male | Mumbai, Maharashtra | Rajesh Sharma | 9876543211
```

## Programs and Schools Mapping:

### School of Management
- **BBA** (Bachelor of Business Administration) - Semesters 1-6
- **BCOM** (Bachelor of Commerce) - Semesters 1-6

### School of Computer Science and Emerging Technology  
- **B.Sc. CS** (Bachelor of Science in Computer Science) - Semesters 1-6
- **BCA** (Bachelor of Computer Applications) - Semesters 1-6

### School of Sports Studies
- **B.Sc. SM** (Bachelor of Science in Sports Management) - Semesters 1-6
- **M.Sc. SEM** (Master of Science in Sports Event Management) - Semesters 1-4

## Sample Enrollment Number Format:
- **Management**: TU/MAN/BBA/001, TU/MAN/BCOM/001
- **Computer Science**: TU/CS/BSC/001, TU/CS/BCA/001  
- **Sports**: TU/SPT/BSC/001, TU/SPT/MSC/001

## Next Steps:
1. Provide your student data in any of the above formats
2. I'll generate the complete SQL insert statements
3. You can then run the SQL in your Supabase database
4. Students will be able to login and see their specific program and semester

Please share your student data, and I'll create the complete database setup for you!