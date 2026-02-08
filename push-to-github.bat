@echo off
echo ========================================
echo   Push to GitHub - Setup Script
echo ========================================
echo.

echo This script will help you push your project to GitHub.
echo.
echo Before running this script, make sure you have:
echo 1. Created a GitHub account
echo 2. Created a new repository on GitHub
echo 3. Have your GitHub username ready
echo.

set /p continue="Ready to continue? (Y/N): "
if /i not "%continue%"=="Y" (
    echo Setup cancelled.
    pause
    exit /b
)

echo.
echo ========================================
echo   Step 1: GitHub Repository Details
echo ========================================
echo.

set /p username="Enter your GitHub username: "
set /p reponame="Enter repository name (e.g., transstadia-attendance): "

echo.
echo Your repository URL will be:
echo https://github.com/%username%/%reponame%
echo.

set /p confirm="Is this correct? (Y/N): "
if /i not "%confirm%"=="Y" (
    echo Please run the script again with correct details.
    pause
    exit /b
)

echo.
echo ========================================
echo   Step 2: Initializing Git
echo ========================================
echo.

echo Checking if git is already initialized...
if exist .git (
    echo Git already initialized.
) else (
    echo Initializing git repository...
    git init
    if errorlevel 1 (
        echo.
        echo ERROR: Git initialization failed!
        echo Make sure Git is installed: https://git-scm.com/download/win
        pause
        exit /b 1
    )
    echo Git initialized successfully!
)

echo.
echo ========================================
echo   Step 3: Adding Files
echo ========================================
echo.

echo Adding all files to git...
git add .
if errorlevel 1 (
    echo ERROR: Failed to add files!
    pause
    exit /b 1
)
echo Files added successfully!

echo.
echo ========================================
echo   Step 4: Creating Commit
echo ========================================
echo.

echo Creating initial commit...
git commit -m "Initial commit: Transstadia Attendance System"
if errorlevel 1 (
    echo.
    echo Note: If you see 'nothing to commit', files are already committed.
)

echo.
echo ========================================
echo   Step 5: Connecting to GitHub
echo ========================================
echo.

echo Checking for existing remote...
git remote remove origin 2>nul

echo Adding GitHub remote...
git remote add origin https://github.com/%username%/%reponame%.git
if errorlevel 1 (
    echo ERROR: Failed to add remote!
    pause
    exit /b 1
)
echo Remote added successfully!

echo.
echo ========================================
echo   Step 6: Pushing to GitHub
echo ========================================
echo.

echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
echo.
echo IMPORTANT: When prompted for credentials:
echo - Username: %username%
echo - Password: Use your Personal Access Token (NOT your password)
echo.
echo Don't have a token? Get one here:
echo https://github.com/settings/tokens
echo.

git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Push Failed - Troubleshooting
    echo ========================================
    echo.
    echo Common issues:
    echo 1. Wrong credentials - Use Personal Access Token
    echo 2. Repository doesn't exist - Create it on GitHub first
    echo 3. Network issues - Check your internet connection
    echo.
    echo For help, see: GITHUB_SETUP.md
    pause
    exit /b 1
)

echo.
echo ========================================
echo   SUCCESS! 🎉
echo ========================================
echo.
echo Your project is now on GitHub!
echo.
echo Repository URL:
echo https://github.com/%username%/%reponame%
echo.
echo Next steps:
echo 1. Visit your repository on GitHub
echo 2. Deploy to Vercel/Netlify (see DEPLOYMENT_GUIDE.md)
echo 3. Share with your team!
echo.
echo To update your repository in the future, run:
echo   git add .
echo   git commit -m "Your update message"
echo   git push
echo.

pause
