# Supabase Database Setup Guide

## Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login to your account
3. Click "New Project"
4. Choose your organization
5. Enter project name: "attendance-system"
6. Enter database password (save this!)
7. Select region closest to you
8. Click "Create new project"

## Step 2: Get Your Project Credentials
1. In your Supabase dashboard, go to Settings → API
2. Copy your Project URL
3. Copy your anon/public key

## Step 3: Configure Environment Variables
Update your `.env` file with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Create Database Table
1. In Supabase dashboard, go to SQL Editor
2. Copy and paste the contents of `supabase-setup.sql`
3. Click "Run" to execute the SQL

## Step 5: Install Supabase Package
Run this command in your project directory:
```bash
npm install @supabase/supabase-js
```

## Step 6: Test the Connection
1. Start your development server: `npm run dev`
2. Try logging in with these credentials:
   - Username: `bba001`, Password: `pass123`
   - Username: `cs001`, Password: `pass123`
   - Username: `bsc001`, Password: `pass123`

## Database Schema
The `students` table has the following structure:
- `id` (UUID, Primary Key)
- `username` (VARCHAR, Unique)
- `password` (VARCHAR)
- `program` (VARCHAR) - e.g., "BBA", "B.Sc. CS"
- `school` (VARCHAR) - e.g., "management", "computer-science"
- `created_at` (TIMESTAMP)

## Security Notes
- Row Level Security (RLS) is enabled
- Students can read their own data
- In production, implement proper password hashing
- Consider using Supabase Auth instead of custom authentication

## Troubleshooting
- Make sure your .env file is in the project root
- Restart your dev server after updating .env
- Check browser console for any connection errors
- Verify your Supabase URL and key are correct