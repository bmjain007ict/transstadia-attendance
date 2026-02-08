# 🎓 Transstadia University - Online Attendance Tracking System

A modern, responsive web application for managing student attendance with role-based access control, built with React, TypeScript, and Vite.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)

## ✨ Features

### 👨‍🎓 Student Features
- **Email-based Authentication** - Secure login with email and password
- **Personalized Dashboard** - View attendance sheets by semester
- **Subject-wise Attendance** - Direct links to Google Sheets for each subject
- **Cumulative Attendance** - View overall attendance statistics
- **Password Management** - Change password after first login
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop

### 👨‍💼 Admin Features
- **Student Management** - Add, edit, delete, and search students
- **Excel Import** - Bulk import students from Excel files
- **Advanced Filtering** - Filter by school, program, semester
- **Pagination** - Manage large student databases efficiently
- **Statistics Dashboard** - View total students and program distribution
- **Academic Structure Management** - Manage schools, programs, and semesters

### 🏫 Academic Structure
- **3 Schools:**
  - School of Management
  - School of Computer Studies and Emerging Technology
  - School of Sports Studies

- **6 Programs:**
  - Bachelor of Business Administration (BBA)
  - Bachelor of Commerce (BCOM)
  - Bachelor of Science (Computer Science)
  - Bachelor of Computer Application (BCA)
  - Bachelor of Science (Sports Management)
  - Master of Science (Sports and Event Management)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/transstadia-attendance.git
cd transstadia-attendance
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Open in browser:**
```
http://localhost:5173
```

## 🔐 Default Credentials

### Admin Accounts:
- **Email:** `admin@tsuniv.edu.in` | **Password:** `Admin@123`
- **Email:** `principal@tsuniv.edu.in` | **Password:** `Principal@123`
- **Email:** `registrar@tsuniv.edu.in` | **Password:** `Registrar@123`

### Student Account (Sample):
- **Email:** `aarya.h.bagda@tsuniv.edu.in` | **Password:** `TU@12345`

## 📦 Build for Production

```bash
npm run build
```

The build files will be in the `dist` folder.

## 🌐 Deployment

### Deploy to Vercel (Recommended):
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Or use the deploy script:
```bash
# Windows
deploy.bat

# Then choose your platform
```

See `DEPLOYMENT_GUIDE.md` for detailed instructions.

## 📁 Project Structure

```
project/
├── src/
│   ├── components/          # React components
│   │   ├── AdminDashboard.tsx
│   │   ├── Homepage.tsx
│   │   ├── Login.tsx
│   │   └── ...
│   ├── contexts/           # React contexts
│   │   └── AuthContext.tsx
│   ├── utils/              # Utility functions
│   │   ├── dataManager.ts
│   │   └── excelReader.ts
│   ├── lib/                # Third-party configs
│   │   └── supabase.ts
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── transstadia-students-final.json  # Student data
└── package.json
```

## 🛠️ Tech Stack

- **Frontend:** React 18.3 with TypeScript
- **Build Tool:** Vite 5.4
- **Routing:** React Router DOM 6.26
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Excel Processing:** XLSX library
- **State Management:** React Context API

## 📊 Data Management

### Student Data Storage:
- **Development:** localStorage (browser-based)
- **Production:** JSON file with localStorage backup
- **Import:** Excel file support (.xlsx, .xls)

### Data Persistence:
- Automatic localStorage backup
- JSON file download on changes
- Excel import/export functionality

## 🎨 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## 🔧 Configuration

### Update School/Program Names:
Edit `src/components/Homepage.tsx` and `src/components/AdminDashboard.tsx`

### Update Google Sheets URLs:
Edit the `getGoogleSheetUrl()` function in `src/components/Homepage.tsx`

### Add New Admin Users:
Edit `src/contexts/AuthContext.tsx` in the `adminUsers` array

## 📚 Documentation

- `START_HERE.md` - Quick start guide
- `DEPLOYMENT_GUIDE.md` - Complete deployment instructions
- `QUICK_DEPLOY.md` - 5-minute deployment guide
- `HOSTING_SUMMARY.md` - Hosting options comparison
- `DATA_PERSISTENCE_GUIDE.md` - Data management guide
- `RESPONSIVE_DESIGN_UPDATE.md` - Responsive design details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Transstadia University IT Team**

## 🙏 Acknowledgments

- Built for Transstadia University
- Designed for easy student attendance tracking
- Optimized for mobile and desktop use

## 📞 Support

For support, email: support@tsuniv.edu.in

## 🔄 Version History

- **v1.0.0** (2026-02-08)
  - Initial release
  - Student and admin dashboards
  - Excel import functionality
  - Responsive design
  - Role-based access control

---

**Made with ❤️ for Transstadia University**
