# 📦 GitHub Setup Guide

## Step-by-Step Guide to Push Your Project to GitHub

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration process

### Step 2: Create a New Repository

1. **Go to GitHub:**
   - Visit https://github.com/new
   - Or click the "+" icon → "New repository"

2. **Repository Settings:**
   - **Repository name:** `transstadia-attendance` (or your choice)
   - **Description:** "Online Attendance Tracking System for Transstadia University"
   - **Visibility:** Choose "Public" or "Private"
   - **DO NOT** initialize with README (we already have one)
   - Click "Create repository"

### Step 3: Initialize Git in Your Project

Open Command Prompt in your project folder and run:

```bash
cd "C:\Users\Bhavesh Jain\Downloads\Attendance Website\project"
```

### Step 4: Initialize Git Repository

```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Transstadia Attendance System"
```

### Step 5: Connect to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/transstadia-attendance.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 6: Enter GitHub Credentials

When prompted:
- **Username:** Your GitHub username
- **Password:** Use a Personal Access Token (not your password)

#### How to Create Personal Access Token:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Transstadia Attendance"
4. Select scopes: Check "repo"
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password

---

## 🎯 Complete Command Sequence

Copy and paste these commands one by one:

```bash
# Navigate to project
cd "C:\Users\Bhavesh Jain\Downloads\Attendance Website\project"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Transstadia Attendance System"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/transstadia-attendance.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🔄 After Initial Setup

### To Update Your Repository:

```bash
# Add changes
git add .

# Commit with message
git commit -m "Your update message"

# Push to GitHub
git push
```

---

## 🚀 Deploy from GitHub

### Option 1: Vercel (Automatic Deployment)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select your repository: `transstadia-attendance`
5. Click "Deploy"
6. Done! Auto-deploys on every push

### Option 2: Netlify (Automatic Deployment)

1. Go to https://netlify.com
2. Sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Click "Deploy"
6. Done! Auto-deploys on every push

---

## 📝 Useful Git Commands

```bash
# Check status
git status

# View commit history
git log

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes
git pull

# View remote URL
git remote -v
```

---

## 🔒 Security Note

The `.gitignore` file is already configured to exclude:
- `node_modules/`
- `dist/`
- `.env` files
- Backup files

Your sensitive data is protected!

---

## ❓ Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/transstadia-attendance.git
```

### Error: "failed to push"
```bash
git pull origin main --rebase
git push origin main
```

### Error: "Permission denied"
- Make sure you're using a Personal Access Token, not your password
- Check token has "repo" permissions

---

## 🎉 Your GitHub Repository is Ready!

After pushing, your repository will be available at:
```
https://github.com/YOUR_USERNAME/transstadia-attendance
```

You can now:
- ✅ Share your code
- ✅ Deploy automatically
- ✅ Collaborate with others
- ✅ Track changes
- ✅ Backup your work

---

## 📱 Quick Reference Card

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main

# Regular updates
git add .
git commit -m "Update message"
git push
```

---

**Need help?** Check GitHub's documentation: https://docs.github.com
