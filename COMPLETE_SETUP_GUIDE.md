# Complete Supabase Integration Setup

## 🚀 Quick Setup Steps

### 1. Install Supabase Package
**Run this command in your project directory:**
```bash
npm install @supabase/supabase-js
```

### 2. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create account
2. Create new project: "attendance-system"
3. Save your database password
4. Wait for project to be ready (2-3 minutes)

### 3. Get Your Credentials
In Supabase Dashboard → Settings → API:
- Copy **Project URL**
- Copy **anon public key**

### 4. Update Environment Variables
Edit your `.env` file:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Create Database Table
In Supabase Dashboard → SQL Editor, run this SQL:

```sql
-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    program VARCHAR(100) NOT NULL,
    school VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample data
INSERT INTO students (username, password, program, school) VALUES
('bba001', 'pass123', 'BBA', 'management'),
('bba002', 'pass123', 'BBA', 'management'),
('bcom001', 'pass123', 'BCOM', 'management'),
('cs001', 'pass123', 'B.Sc. CS', 'computer-science'),
('cs002', 'pass123', 'B.Sc. CS', 'computer-science'),
('bca001', 'pass123', 'BCA', 'computer-science'),
('bsc001', 'pass123', 'B.Sc. SM', 'sports'),
('bsc002', 'pass123', 'B.Sc. SM', 'sports'),
('msc001', 'pass123', 'M.Sc. SEM', 'sports');

-- Enable Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- Allow reading student data
CREATE POLICY "Allow read access to students" ON students
    FOR SELECT USING (true);
```

### 6. Test Your Setup
1. Start dev server: `npm run dev`
2. Try logging in with:
   - **Management**: `bba001` / `pass123`
   - **Computer Science**: `cs001` / `pass123`
   - **Sports**: `bsc001` / `pass123`

## ✅ What's Already Done

I've already updated your code to:
- ✅ Created Supabase client configuration (`src/lib/supabase.ts`)
- ✅ Updated AuthContext to use Supabase database
- ✅ Modified Login component for async authentication
- ✅ Added proper error handling and loading states
- ✅ Updated package.json with Supabase dependency

## 🔧 Files Modified

1. **`src/contexts/AuthContext.tsx`** - Now uses Supabase for authentication
2. **`src/components/Login.tsx`** - Updated for async login
3. **`src/lib/supabase.ts`** - Supabase client configuration
4. **`.env`** - Environment variables template
5. **`package.json`** - Added Supabase dependency

## 🎯 Next Steps

1. **Install the package**: `npm install @supabase/supabase-js`
2. **Set up Supabase project** (follow steps above)
3. **Update .env file** with your credentials
4. **Run the SQL** to create the database table
5. **Test login** with the sample credentials

## 🔒 Security Notes

- In production, use proper password hashing (bcrypt)
- Consider using Supabase Auth instead of custom auth
- Enable Row Level Security policies
- Use environment variables for sensitive data

## 🐛 Troubleshooting

- **"Module not found"**: Run `npm install @supabase/supabase-js`
- **"Invalid credentials"**: Check your .env file
- **"Connection failed"**: Verify Supabase URL and key
- **"Table doesn't exist"**: Run the SQL script in Supabase

Your authentication system is now ready for Supabase integration! 🚀