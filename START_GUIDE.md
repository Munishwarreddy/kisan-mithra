# 🚀 Quick Start Guide - KisanMithra Platform

## ⚡ Quick Start (3 Steps)

### Step 1: Start MongoDB
```bash
# Windows
net start MongoDB

# Mac/Linux
brew services start mongodb-community
```

### Step 2: Start API (Backend)
Open Terminal 1:
```bash
cd api
npm install  # First time only
npm start
```

Wait for: `✅ MongoDB connected successfully`

### Step 3: Start Client (Frontend)
Open Terminal 2:
```bash
cd client
npm install  # First time only
npm run dev
```

### Step 4: Open Browser
Visit: **http://localhost:5173**

---

## 🎯 What You Should See

### API Terminal (Terminal 1):
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
🔌 Socket.IO initialized
📅 Subscription automation initialized
📋 Contract automation initialized
```

### Client Terminal (Terminal 2):
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Browser (http://localhost:5173):
- Beautiful 3D animated loading screen with floating leaves 🌿
- Green gradient background
- KisanMithra homepage with agriculture theme

---

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] API server started on port 5000
- [ ] Client dev server started on port 5173
- [ ] No errors in API terminal
- [ ] No errors in Client terminal
- [ ] Browser shows KisanMithra homepage
- [ ] No CORS errors in browser console (F12)

---

## 🐛 Common Issues

### Issue: "MongoDB connection error"
**Solution:** Start MongoDB first
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community
```

### Issue: "Port 5000 already in use"
**Solution:** Kill the process
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Issue: "Cannot find module"
**Solution:** Install dependencies
```bash
# In api folder
cd api
npm install

# In client folder
cd client
npm install
```

---

## 📱 Test the Platform

### 1. Register a New User
- Click "Register" button
- Fill in details
- Choose role: Consumer or Farmer

### 2. Browse Products
- Click "Products" in navigation
- See product listings
- Use filters and search

### 3. View Farmers
- Click "Farmers" in navigation
- Browse farmer profiles
- See farm details

### 4. Admin Features (if admin)
- Login as admin
- Access admin dashboard
- Manage users, products, reviews

---

## 🔧 Environment Setup (First Time Only)

### API Environment (.env)
File: `api/.env`
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/kisanmithra
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=90d
NODE_ENV=development
```

### Client Environment (.env)
File: `client/.env`
```env
VITE_BACKEND_URL=http://localhost:5000
VITE_API_URL=http://localhost:5000/api
```

---

## 📊 Platform Features

### ✅ Implemented Features:
- 🌾 3D Animated UI with agriculture theme
- 👤 User authentication (Register/Login)
- 🛒 Product browsing and filtering
- 🚜 Farmer profiles
- 📦 Order management
- 🔔 Real-time notifications
- 💬 Direct messaging
- ⭐ Reviews and ratings
- ❤️ Wishlist
- 🔄 Subscriptions
- 📋 Contracts
- 💳 Multiple payment options
- 👨‍💼 Admin dashboard
- 📱 Mobile responsive

---

## 🎨 UI/UX Features

### 3D Animations:
- Floating leaf particles
- Pulsing logo with rotation
- Animated background blobs
- Smooth transitions
- Custom scrollbar

### Color Theme:
- Primary: Emerald Green (#10b981)
- Secondary: Forest Green (#047857)
- Accent: Light Green (#d1fae5)

---

## 📚 Documentation

- `API_CLIENT_CONNECTION_GUIDE.md` - Detailed connection guide
- `UI_UX_ENHANCEMENTS.md` - UI/UX documentation
- `FIGMA_ASSETS_GUIDE.md` - Asset integration guide
- `ACCESSIBILITY_IMPLEMENTATION.md` - Accessibility features
- `TASKS_28_38_COMPLETION_REPORT.md` - Implementation report

---

## 🆘 Need Help?

1. Check both terminal windows for errors
2. Check browser console (F12) for errors
3. Verify MongoDB is running
4. Ensure all dependencies are installed
5. Check environment variables are set

---

## 🎉 Success!

If you see:
- ✅ API running on port 5000
- ✅ Client running on port 5173
- ✅ Beautiful homepage with 3D animations
- ✅ No errors in console

**Congratulations! Your KisanMithra platform is running! 🌾**

---

**Quick Commands:**

```bash
# Start everything (from root)
# Terminal 1
cd api && npm start

# Terminal 2
cd client && npm run dev
```

**Access Points:**
- Frontend: http://localhost:5173
- API: http://localhost:5000
- API Health: http://localhost:5000/api/health

---

**Last Updated**: December 2024
**Status**: ✅ Ready to Run
