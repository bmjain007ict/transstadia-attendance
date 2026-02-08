# Free Hosting & Deployment Guide

## Best Free Hosting Options for Your Attendance System

### Option 1: Vercel (Recommended) ⭐
**Free Domain:** `your-project.vercel.app`

**Why Vercel:**
- ✅ Automatic HTTPS
- ✅ Fast global CDN
- ✅ Zero configuration for React/Vite
- ✅ Automatic deployments from Git
- ✅ Free custom domain support

**Steps to Deploy:**

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Build your project:**
   ```bash
   cd project
   npm run build
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Link to your account (create free account if needed)
   - Confirm project settings
   - Get your live URL: `https://transstadia-attendance.vercel.app`

**Custom Domain (Optional):**
- Go to Vercel Dashboard → Your Project → Settings → Domains
- Add your custom domain (if you have one)

---

### Option 2: Netlify
**Free Domain:** `your-project.netlify.app`

**Steps to Deploy:**

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build your project:**
   ```bash
   cd project
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

4. **Or use Drag & Drop:**
   - Go to https://app.netlify.com/drop
   - Drag your `dist` folder
   - Get instant URL

---

### Option 3: GitHub Pages
**Free Domain:** `username.github.io/repository-name`

**Steps to Deploy:**

1. **Install gh-pages:**
   ```bash
   cd project
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   ```json
   {
     "homepage": "https://yourusername.github.io/attendance-system",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts:**
   ```typescript
   export default defineConfig({
     base: '/attendance-system/',
     // ... rest of config
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

---

### Option 4: Render
**Free Domain:** `your-project.onrender.com`

**Steps to Deploy:**

1. Go to https://render.com
2. Create free account
3. Click "New +" → "Static Site"
4. Connect your GitHub repository
5. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
6. Click "Create Static Site"

---

## Quick Deploy Script

I'll create a deployment script for you:

```bash
# deploy.bat (for Windows)
@echo off
echo Building project...
cd project
call npm run build
echo.
echo Build complete! Choose deployment option:
echo 1. Vercel (Recommended)
echo 2. Netlify
echo 3. GitHub Pages
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo Deploying to Vercel...
    call vercel --prod
)
if "%choice%"=="2" (
    echo Deploying to Netlify...
    call netlify deploy --prod
)
if "%choice%"=="3" (
    echo Deploying to GitHub Pages...
    call npm run deploy
)

echo.
echo Deployment complete!
pause
```

---

## Important Notes Before Deployment

### 1. Environment Variables
Your project uses localStorage for data persistence. For production, consider:
- Using a real database (Supabase free tier)
- Or keep localStorage (data stays in browser)

### 2. Update Base URL
If using a subdirectory, update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/', // or '/your-subdirectory/'
  // ...
})
```

### 3. Image Path
Update the logo path in `Homepage.tsx` and `Login.tsx`:
```typescript
// Change from:
src="/WhatsApp Image 2025-06-19 at 16.44.47.jpeg"

// To:
src="/logo.jpg"
```

Then rename the image file to `logo.jpg` in the `public` folder.

---

## Recommended: Vercel Deployment (Step by Step)

### Method 1: Using Vercel CLI (Fastest)

1. **Open Command Prompt in your project folder:**
   ```bash
   cd "C:\Users\Bhavesh Jain\Downloads\Attendance Website\project"
   ```

2. **Install Vercel CLI globally:**
   ```bash
   npm install -g vercel
   ```

3. **Login to Vercel:**
   ```bash
   vercel login
   ```

4. **Deploy:**
   ```bash
   vercel
   ```

5. **For production deployment:**
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard (Easiest)

1. **Push your code to GitHub:**
   - Create a new repository on GitHub
   - Push your project code

2. **Go to Vercel:**
   - Visit https://vercel.com
   - Sign up with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!** Your site will be live at:
   ```
   https://your-project-name.vercel.app
   ```

---

## Free Domain Options

### Get a Free Custom Domain:

1. **Freenom** (Free .tk, .ml, .ga, .cf, .gq domains)
   - Visit: https://www.freenom.com
   - Search for available domain
   - Register for free (up to 12 months)

2. **InfinityFree** (Free subdomain)
   - Visit: https://infinityfree.net
   - Get free subdomain like: `yoursite.rf.gd`

3. **Use Vercel/Netlify subdomain** (Easiest)
   - `transstadia-attendance.vercel.app`
   - `transstadia-attendance.netlify.app`

---

## Post-Deployment Checklist

- [ ] Test login with admin credentials
- [ ] Test student login
- [ ] Verify attendance sheets load correctly
- [ ] Test on mobile devices
- [ ] Check all Google Sheets links work
- [ ] Test Excel import functionality
- [ ] Verify responsive design
- [ ] Share URL with users

---

## Support & Troubleshooting

### Build Errors:
```bash
# Clear cache and rebuild
npm run build -- --force
```

### Deployment Fails:
```bash
# Check Node version (should be 16+)
node --version

# Update dependencies
npm install
```

### 404 Errors on Refresh:
Add `_redirects` file in `public` folder:
```
/*    /index.html   200
```

---

## Your Project is Ready to Deploy! 🚀

**Recommended Next Steps:**
1. Build the project: `npm run build`
2. Deploy to Vercel: `vercel --prod`
3. Get your free URL: `https://transstadia-attendance.vercel.app`
4. Share with students and admins!
