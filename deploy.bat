@echo off
echo ========================================
echo   Transstadia Attendance System
echo   Deployment Script
echo ========================================
echo.

echo Building project...
call npm run build

if errorlevel 1 (
    echo.
    echo Build failed! Please fix errors and try again.
    pause
    exit /b 1
)

echo.
echo Build successful!
echo.
echo Choose deployment platform:
echo.
echo 1. Vercel (Recommended - Fast & Easy)
echo 2. Netlify (Alternative)
echo 3. Just build (manual deployment)
echo.

set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Deploying to Vercel...
    echo.
    echo If you haven't installed Vercel CLI, run: npm install -g vercel
    echo.
    call vercel --prod
    echo.
    echo Deployment complete!
    echo Your site is now live!
)

if "%choice%"=="2" (
    echo.
    echo Deploying to Netlify...
    echo.
    echo If you haven't installed Netlify CLI, run: npm install -g netlify-cli
    echo.
    call netlify deploy --prod
    echo.
    echo Deployment complete!
)

if "%choice%"=="3" (
    echo.
    echo Build files are in the 'dist' folder.
    echo You can manually upload them to any hosting service.
    echo.
    explorer dist
)

echo.
echo ========================================
echo   Deployment Process Complete!
echo ========================================
pause
