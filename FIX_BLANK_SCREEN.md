# 🔧 Fix Blank Green Screen Issue

## Problem
You're seeing a blank green screen when opening http://localhost:5173

## Root Causes & Solutions

### ✅ Solution 1: Install Dependencies (Most Common)

```bash
# Open Command Prompt in project root
cd client
npm install
cd ..

cd api
npm install
cd ..
```

**Why:** The node_modules folder might be missing or incomplete.

---

### ✅ Solution 2: Start Both Servers

#### Step 1: Start API Server
```bash
# Terminal 1
cd api
npm start
```

**Wait for:** "Server running on port 5000" and "MongoDB connected"

#### Step 2: Start Client
```bash
# Terminal 2
cd client
npm run dev
```

**Wait for:** "Local: http://localhost:5173/"

---

### ✅ Solution 3: Check MongoDB

```bash
# Start MongoDB
net start MongoDB
```

**Or:** Open MongoDB Compass and start the database

---

### ✅ Solution 4: Clear Browser Cache

1. Press `Ctrl + Shift + Delete`
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh the page (`Ctrl + F5`)

---

### ✅ Solution 5: Check Browser Console

1. Open browser (Chrome/Edge/Firefox)
2. Press `F12` to open Developer Tools
3. Click "Console" tab
4. Look for error messages

**Common Errors:**

#### Error: "Failed to fetch"
**Solution:** API server is not running. Start it with `cd api && npm start`

#### Error: "Module not found"
**Solution:** Dependencies missing. Run `npm install` in client folder

#### Error: "Cannot connect to MongoDB"
**Solution:** Start MongoDB with `net start MongoDB`

---

### ✅ Solution 6: Use Automated Scripts

#### Option A: Complete Setup
```bash
install-all.bat
```

#### Option B: Interactive Menu
```bash
LAUNCH.bat
```
Then choose option 3 (Start Platform)

#### Option C: Direct Start
```bash
start-dev.bat
```

---

### ✅ Solution 7: Manual Verification

#### Check 1: Node.js Installed
```bash
node --version
```
Should show: v16.x.x or higher

#### Check 2: npm Installed
```bash
npm --version
```
Should show: 8.x.x or higher

#### Check 3: Dependencies Installed
```bash
# Check if folders exist
dir client\node_modules
dir api\node_modules
```

#### Check 4: Ports Available
```bash
# Check if port 5000 is free
netstat -ano | findstr :5000

# Check if port 5173 is free
netstat -ano | findstr :5173
```

---

### ✅ Solution 8: Complete Reset

If nothing works, do a complete reset:

```bash
# 1. Stop all servers (close terminal windows)

# 2. Delete node_modules
cd client
rmdir /s /q node_modules
del package-lock.json

cd ../api
rmdir /s /q node_modules
del package-lock.json

cd ..

# 3. Reinstall everything
install-all.bat

# 4. Start fresh
start-dev.bat
```

---

## 🎯 Step-by-Step Fix (Recommended)

### Step 1: Verify Prerequisites
```bash
node --version
npm --version
mongod --version
```

All should return version numbers.

### Step 2: Install Dependencies
```bash
install-all.bat
```

Wait for "Installation Complete!"

### Step 3: Start MongoDB
```bash
net start MongoDB
```

### Step 4: Start Servers
```bash
start-dev.bat
```

Two windows should open:
- API Server (port 5000)
- Client Server (port 5173)

### Step 5: Open Browser
```
http://localhost:5173
```

### Step 6: Check What You Should See

#### Loading Screen (2-3 seconds):
- Animated gradient background
- Floating particles
- Rotating wheat logo (🌾)
- Progress bar
- "KisanMithra" text

#### Homepage:
- Navigation bar with logo
- Hero section with "Farm Fresh Produce"
- Call-to-action buttons
- Featured products
- Farmer profiles
- Footer

---

## 🐛 Still Not Working?

### Check API Server Window

Should show:
```
Server running on port 5000
MongoDB connected successfully
Socket.IO initialized
```

If you see errors:
- MongoDB error → Start MongoDB
- Port error → Kill process on port 5000
- Module error → Run `npm install` in api folder

### Check Client Window

Should show:
```
VITE v6.x.x ready in xxx ms
➜ Local: http://localhost:5173/
➜ Network: use --host to expose
```

If you see errors:
- Module error → Run `npm install` in client folder
- Port error → Kill process on port 5173

### Check Browser Console (F12)

Look for:
- Red error messages
- Failed network requests
- Module loading errors

---

## 📞 Quick Diagnostic

Run this command to check everything:
```bash
verify-setup.bat
```

This will tell you what's missing.

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] npm installed
- [ ] MongoDB installed and running
- [ ] API dependencies installed (api/node_modules exists)
- [ ] Client dependencies installed (client/node_modules exists)
- [ ] API server running (port 5000)
- [ ] Client server running (port 5173)
- [ ] No errors in API terminal
- [ ] No errors in Client terminal
- [ ] No errors in browser console
- [ ] Can see loading animation
- [ ] Homepage loads with content

---

## 🎉 Expected Result

When everything works, you should see:

1. **Loading Screen** (2-3 seconds)
   - Beautiful 3D animations
   - Gradient background
   - Rotating logo
   - Progress bar

2. **Homepage**
   - Navigation with KisanMithra logo
   - Hero section with green gradient
   - "Farm Fresh Produce Delivered to Your Door"
   - Browse Products and Meet Our Farmers buttons
   - How It Works section
   - Statistics (2,500+ Farmers, etc.)
   - Featured Products grid
   - Farmer profiles
   - Testimonials
   - Call-to-action section

3. **Navigation Works**
   - Click "Products" → See product listing
   - Click "Farmers" → See farmer profiles
   - Click "Login" → See login form
   - Click "Register" → See registration form

---

## 💡 Pro Tips

1. **Always start API before Client**
   - API must be running for client to work
   - Wait for "MongoDB connected" message

2. **Check both terminal windows**
   - API window should show no errors
   - Client window should show "ready in xxx ms"

3. **Use browser console**
   - F12 is your friend
   - Check for red error messages

4. **Clear cache often**
   - Ctrl + Shift + Delete
   - Or use Incognito mode

5. **Use the scripts**
   - `install-all.bat` for setup
   - `start-dev.bat` for starting
   - `verify-setup.bat` for checking

---

## 🚀 Quick Fix Command

Try this one-liner:
```bash
install-all.bat && net start MongoDB && start-dev.bat
```

This will:
1. Install all dependencies
2. Start MongoDB
3. Start both servers
4. Open browser

---

## 📧 Still Stuck?

1. Check `verify-setup.bat` output
2. Look at API terminal for errors
3. Look at Client terminal for errors
4. Check browser console (F12)
5. Try complete reset (Solution 8)

---

**Remember:** The blank green screen means the HTML is loading but React isn't rendering. This is almost always because:
- Dependencies not installed
- API server not running
- MongoDB not running
- Browser cache issue

Follow the steps above and you'll see your beautiful app! 🎉
