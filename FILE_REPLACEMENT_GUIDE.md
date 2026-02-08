# 📁 File Replacement Guide - Where to Replace Data

## 🎯 **Exact File Location**

The file you need to replace is:

```
📂 project/
   📄 transstadia-students-final.json  ← REPLACE THIS FILE
```

## 🔄 **Step-by-Step Replacement Process**

### **Step 1: Import Excel Data**
1. Login to admin dashboard
2. Click "Import Excel" button
3. Upload your Excel file with student data
4. Wait for processing to complete
5. **A file will automatically download** to your computer

### **Step 2: Locate Downloaded File**
The downloaded file will be named:
```
transstadia-students-final.json
```

**Common download locations:**
- **Windows**: `C:\Users\[YourName]\Downloads\transstadia-students-final.json`
- **Mac**: `/Users/[YourName]/Downloads/transstadia-students-final.json`
- **Linux**: `/home/[YourName]/Downloads/transstadia-students-final.json`

### **Step 3: Replace Project File**
1. **Navigate to your project folder**
2. **Find the existing file**: `project/transstadia-students-final.json`
3. **Delete or rename** the old file (optional backup)
4. **Copy the downloaded file** to the project folder
5. **Ensure the name is exactly**: `transstadia-students-final.json`

## 📂 **Visual Directory Structure**

```
📁 Your Project Folder/
├── 📁 project/
│   ├── 📁 src/
│   ├── 📁 public/
│   ├── 📁 node_modules/
│   ├── 📄 package.json
│   ├── 📄 index.html
│   ├── 📄 transstadia-students-final.json  ← REPLACE THIS FILE
│   └── ... (other files)
```

## 🖥️ **Platform-Specific Instructions**

### **Windows Users:**
1. Open File Explorer
2. Navigate to your project folder
3. Look for `transstadia-students-final.json`
4. Right-click → Delete (or rename to backup)
5. Copy downloaded file from Downloads folder
6. Paste into project folder

### **Mac Users:**
1. Open Finder
2. Navigate to your project folder
3. Look for `transstadia-students-final.json`
4. Drag to Trash (or rename to backup)
5. Copy downloaded file from Downloads folder
6. Paste into project folder

### **Linux Users:**
1. Open file manager or terminal
2. Navigate to project directory
3. Remove or backup existing file:
   ```bash
   mv transstadia-students-final.json transstadia-students-final.json.backup
   ```
4. Copy downloaded file:
   ```bash
   cp ~/Downloads/transstadia-students-final.json ./
   ```

## ⚠️ **Important Notes**

### **File Name Must Be Exact:**
- ✅ `transstadia-students-final.json` (correct)
- ❌ `transstadia-students-final (1).json` (wrong)
- ❌ `transstadia-students-final.json.txt` (wrong)
- ❌ `students.json` (wrong)

### **File Location Must Be Exact:**
- ✅ `project/transstadia-students-final.json` (correct)
- ❌ `project/src/transstadia-students-final.json` (wrong)
- ❌ `project/data/transstadia-students-final.json` (wrong)

## 🔄 **After Replacement**

### **Step 4: Restart Application**
1. **Stop your development server** (Ctrl+C in terminal)
2. **Start it again**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
3. **Refresh your browser**
4. **Login and check** - your imported students should be there permanently

## 🛠️ **Alternative Method (No File Replacement)**

If you don't want to replace files manually, the data is also stored in your browser:

### **Browser Storage Method:**
1. **Import Excel data** - it saves to browser automatically
2. **Data persists** across page refreshes
3. **No file replacement needed**
4. **Works until you clear browser data**

### **To Check Browser Storage:**
1. Open browser Developer Tools (F12)
2. Go to Application/Storage tab
3. Look for `localStorage`
4. Find `transstadia_students` key
5. Your data is stored there

## 🔍 **Verification Steps**

### **How to Verify Replacement Worked:**
1. **Restart your application**
2. **Login as admin**
3. **Go to Student Management**
4. **Check student count** - should match your imported data
5. **Search for specific students** you imported
6. **Try logging in as a student** with imported credentials

### **If Data Doesn't Appear:**
1. **Check file name** - must be exactly `transstadia-students-final.json`
2. **Check file location** - must be in `project/` folder (not in subfolders)
3. **Check file content** - should be valid JSON format
4. **Restart application** completely
5. **Clear browser cache** and refresh

## 📋 **Quick Checklist**

- [ ] Excel data imported successfully
- [ ] JSON file downloaded automatically
- [ ] Located project folder
- [ ] Found existing `transstadia-students-final.json`
- [ ] Replaced with downloaded file
- [ ] File name is exactly correct
- [ ] File location is in project root
- [ ] Application restarted
- [ ] Data appears in admin dashboard

---

## 🎉 **You're Done!**

Once you replace the file and restart your application, your Excel imported data will be permanently stored and available every time you use the system.

**The file location is**: `project/transstadia-students-final.json`