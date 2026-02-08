# 🔐 Admin Dashboard - Complete Setup Guide

## ✅ **Admin Dashboard Features**

I've created a comprehensive Admin Dashboard with full database management capabilities:

### **🎛️ Admin Dashboard Features:**
- ✅ **Student Management** - View, add, edit, delete students
- ✅ **Real-time Statistics** - Total students, schools, programs
- ✅ **Advanced Filtering** - Search by name, school, program, semester
- ✅ **Data Export** - Export student data to CSV
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Role-based Access** - Different admin roles with permissions

### **📊 Database Tables Created:**
1. **`students`** - All student information
2. **`admin_users`** - Admin accounts with roles
3. **`attendance_records`** - Attendance tracking
4. **`subjects`** - Course/subject management

## 🚀 **Quick Setup Steps**

### **1. Install Supabase Package**
```bash
npm install @supabase/supabase-js
```

### **2. Create Supabase Project**
1. Go to [supabase.com](https://supabase.com)
2. Create new project: "transstadia-attendance-admin"
3. Save your database password
4. Wait for project setup (2-3 minutes)

### **3. Get Your Credentials**
In Supabase Dashboard → Settings → API:
- Copy **Project URL**
- Copy **anon public key**

### **4. Update Environment Variables**
Edit your `.env` file:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### **5. Create Complete Database**
In Supabase Dashboard → SQL Editor:
- Copy and paste the entire contents of `admin-database-setup.sql`
- Click "Run" to execute (this creates all tables, admin users, and sample data)

### **6. Start the Application**
```bash
npm run dev
```

## 🔑 **Admin Login Credentials**

### **Super Admin (Full Access)**
- **Username**: `admin`
- **Password**: `Admin@123`
- **Role**: System Administrator
- **Permissions**: Full database access, user management

### **Principal**
- **Username**: `principal`
- **Password**: `Principal@123`
- **Role**: Principal
- **Permissions**: Reports, student oversight

### **Registrar**
- **Username**: `registrar`
- **Password**: `Registrar@123`
- **Role**: Registrar
- **Permissions**: Student management, enrollment

### **School Deans**
- **Management**: `dean_management` / `Dean@123`
- **Computer Science**: `dean_cs` / `Dean@123`
- **Sports Studies**: `dean_sports` / `Dean@123`

## 👨‍🎓 **Student Login (For Testing)**
- **Bachelor of Business Administration Student**: `aaryahbagda` / `TU@12345`
- **Computer Science**: `dipanshdparmar` / `TU@12345`
- **Sports**: `anshiajhaveri` / `TU@12345`

## 🎯 **How to Use Admin Dashboard**

### **Login Process:**
1. Go to `http://localhost:5174/`
2. Enter admin credentials (e.g., `admin` / `Admin@123`)
3. **Automatic redirect** to Admin Dashboard

### **Student Management:**
- **View All Students** - Paginated table with all student data
- **Search & Filter** - By name, school, program, semester
- **Add New Student** - Complete form with all required fields
- **Edit Student** - Update existing student information
- **Delete Student** - Remove students (with confirmation)
- **Export Data** - Download student list as CSV

### **Dashboard Statistics:**
- **Total Students**: Real-time count
- **Schools**: 3 (School of Management, School of Computer Studies and Emerging Technology, School of Sports Studies)
- **Programs**: 6 (Bachelor of Business Administration, Bachelor of Commerce, Bachelor of Science (Computer Science), Bachelor of Computer Application, Bachelor of Science (Sports Management), Master of Science (Sports and Event Management))
- **Active Sessions**: Current logged-in users

## 📱 **Admin Dashboard Screenshots**

### **Main Dashboard:**
- Clean, professional interface
- Real-time statistics cards
- Student management table
- Search and filter controls

### **Add Student Modal:**
- Complete form with all fields
- School and program dropdowns
- Validation and error handling

### **Student Table:**
- Sortable columns
- Action buttons (Edit/Delete)
- Responsive design
- Pagination support

## 🔧 **Database Schema**

### **Admin Users Table:**
```sql
- id (UUID, Primary Key)
- username (Unique)
- password
- full_name
- email
- role (super_admin, principal, registrar, dean)
- permissions (Array of strings)
- created_at, updated_at
```

### **Students Table:**
```sql
- All existing student fields
- Enhanced with proper indexing
- Foreign key relationships
```

### **Attendance Records:**
```sql
- student_id (Foreign Key)
- subject, date, status
- marked_by (Admin who marked)
- notes
```

### **Subjects Table:**
```sql
- subject_code, subject_name
- school, program, semester
- credits
```

## 🛡️ **Security Features**

- ✅ **Row Level Security** enabled on all tables
- ✅ **Role-based permissions** for different admin types
- ✅ **Input validation** on all forms
- ✅ **SQL injection protection** via Supabase
- ✅ **Audit trails** with created_at/updated_at timestamps

## 🚀 **Next Steps**

1. **Complete the setup** following steps 1-6 above
2. **Login as admin** using provided credentials
3. **Test student management** features
4. **Add remaining students** using the Add Student form
5. **Customize roles** and permissions as needed

## 📞 **Admin Support**

### **Troubleshooting:**
- **Can't login**: Check username/password case sensitivity
- **Database errors**: Verify Supabase credentials in .env
- **Missing data**: Ensure admin-database-setup.sql ran completely

### **Adding More Admins:**
Use the admin dashboard or run SQL:
```sql
INSERT INTO admin_users (username, password, full_name, email, role) 
VALUES ('newadmin', 'NewPass@123', 'New Admin', 'admin@example.com', 'admin');
```

**Your complete Admin Dashboard is ready! Login with `admin` / `Admin@123` to start managing your university's attendance system.** 🎉