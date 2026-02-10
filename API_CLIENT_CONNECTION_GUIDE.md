# API & Client Connection Guide

## Overview
This guide explains how to connect and run both the API (backend) and Client (frontend) parts of the KisanMithra platform.

---

## 📋 Prerequisites

### Required Software:
- **Node.js**: v16 or higher
- **MongoDB**: v4.4 or higher (running locally or MongoDB Atlas)
- **npm** or **yarn**: Package manager
- **Git**: Version control

---

## 🔧 Setup Instructions

### 1. **API (Backend) Setup**

#### Step 1: Navigate to API folder
```bash
cd api
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Configure Environment Variables
Edit `api/.env` file:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/kisanmithra
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=90d
NODE_ENV=development

# Stripe Payment (Optional - for payment features)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

**Important Notes:**
- Replace `MONGO_URI` with your MongoDB connection string
- Generate a strong `JWT_SECRET` for production
- Get Stripe keys from https://dashboard.stripe.com/apikeys (if using payments)

#### Step 4: Start MongoDB
Make sure MongoDB is running:

**Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or run manually
mongod --dbpath="C:\data\db"
```

**Mac/Linux:**
```bash
# If installed via Homebrew (Mac)
brew services start mongodb-community

# Or run manually
mongod --dbpath=/data/db
```

**MongoDB Atlas (Cloud):**
- Use connection string from MongoDB Atlas dashboard
- Update `MONGO_URI` in `.env` file

#### Step 5: Start API Server
```bash
npm start
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
🔌 Socket.IO initialized
📅 Subscription automation initialized
📋 Contract automation initialized
```

---

### 2. **Client (Frontend) Setup**

#### Step 1: Navigate to Client folder
```bash
cd client
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Configure Environment Variables
Edit `client/.env` file:

```env
VITE_BACKEND_URL=http://localhost:5000
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
```

**Important Notes:**
- `VITE_BACKEND_URL`: Base URL for backend server
- `VITE_API_URL`: API endpoint URL
- `VITE_GOOGLE_CLIENT_ID`: Optional, for Google OAuth login

#### Step 4: Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🚀 Running Both Together

### Option 1: Two Terminal Windows

**Terminal 1 - API:**
```bash
cd api
npm start
```

**Terminal 2 - Client:**
```bash
cd client
npm run dev
```

### Option 2: Using Concurrently (Recommended)

Install concurrently in root:
```bash
npm install -g concurrently
```

Create a script in root `package.json`:
```json
{
  "scripts": {
    "dev": "concurrently \"cd api && npm start\" \"cd client && npm run dev\"",
    "api": "cd api && npm start",
    "client": "cd client && npm run dev"
  }
}
```

Then run:
```bash
npm run dev
```

---

## 🔍 Verifying Connection

### 1. Check API is Running
Open browser and visit:
```
http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "API is running"
}
```

### 2. Check Client is Running
Open browser and visit:
```
http://localhost:5173
```

You should see the KisanMithra homepage with 3D animations.

### 3. Check API-Client Connection
Open browser console (F12) and check for:
- No CORS errors
- API requests going to `http://localhost:5000/api`
- Successful responses from API

---

## 🐛 Common Issues & Solutions

### Issue 1: MongoDB Connection Error
**Error:** `MongoNetworkError: connect ECONNREFUSED`

**Solution:**
- Ensure MongoDB is running
- Check `MONGO_URI` in `api/.env`
- Verify MongoDB port (default: 27017)

### Issue 2: CORS Error
**Error:** `Access to fetch at 'http://localhost:5000/api/...' has been blocked by CORS policy`

**Solution:**
- Check `api/server.js` CORS configuration
- Ensure client URL is in allowed origins:
```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
```

### Issue 3: Port Already in Use
**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
- Kill process using port 5000:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

- Or change port in `api/.env`:
```env
PORT=5001
```

And update `client/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

### Issue 4: Environment Variables Not Loading
**Error:** `undefined` values for environment variables

**Solution:**
- Restart both servers after changing `.env` files
- Ensure `.env` files are in correct locations:
  - `api/.env` for backend
  - `client/.env` for frontend
- Check for typos in variable names

### Issue 5: JWT Authentication Errors
**Error:** `JsonWebTokenError: invalid token`

**Solution:**
- Clear browser localStorage
- Logout and login again
- Check `JWT_SECRET` is set in `api/.env`

---

## 📊 API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (farmer only)
- `PUT /api/products/:id` - Update product (farmer only)
- `DELETE /api/products/:id` - Delete product (farmer only)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status

### Subscriptions
- `GET /api/subscriptions` - Get user subscriptions
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id` - Update subscription
- `DELETE /api/subscriptions/:id` - Cancel subscription

### Contracts
- `GET /api/contracts` - Get user contracts
- `POST /api/contracts` - Create contract
- `PUT /api/contracts/:id/accept` - Accept contract
- `PUT /api/contracts/:id/reject` - Reject contract

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist/:productId` - Add to wishlist
- `DELETE /api/wishlist/:productId` - Remove from wishlist

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/status` - Update user status
- `DELETE /api/admin/users/:id` - Delete user

---

## 🔐 Authentication Flow

### 1. Register/Login
```javascript
// Client-side (Redux action)
const response = await axios.post(`${API_URL}/auth/login`, {
  email: 'user@example.com',
  password: 'password123'
});

// Store token
localStorage.setItem('token', response.data.token);
```

### 2. Authenticated Requests
```javascript
// Client-side (Redux action)
const token = localStorage.getItem('token');
const response = await axios.get(`${API_URL}/orders`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

### 3. Token Verification
```javascript
// API-side (middleware)
const token = req.headers.authorization?.split(' ')[1];
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded;
```

---

## 🧪 Testing the Connection

### Test Script
Create `test-connection.js` in root:

```javascript
const axios = require('axios');

async function testConnection() {
  try {
    // Test API health
    const health = await axios.get('http://localhost:5000/api/health');
    console.log('✅ API Health:', health.data);

    // Test products endpoint
    const products = await axios.get('http://localhost:5000/api/products');
    console.log('✅ Products:', products.data.length, 'products found');

    console.log('\n🎉 Connection successful!');
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testConnection();
```

Run:
```bash
node test-connection.js
```

---

## 📦 Production Deployment

### API Deployment (Heroku/Railway/Render)
1. Set environment variables in hosting platform
2. Update `MONGO_URI` to production MongoDB
3. Set `NODE_ENV=production`
4. Deploy API code

### Client Deployment (Vercel/Netlify)
1. Set environment variables:
   - `VITE_API_URL=https://your-api-domain.com/api`
2. Build client:
   ```bash
   npm run build
   ```
3. Deploy `dist` folder

### Update CORS
In `api/server.js`, add production URL:
```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend-domain.vercel.app'
  ],
  credentials: true
}));
```

---

## 📝 Environment Variables Checklist

### API (.env)
- [ ] PORT
- [ ] MONGO_URI
- [ ] JWT_SECRET
- [ ] JWT_EXPIRE
- [ ] NODE_ENV
- [ ] STRIPE_SECRET_KEY (optional)
- [ ] STRIPE_PUBLISHABLE_KEY (optional)

### Client (.env)
- [ ] VITE_BACKEND_URL
- [ ] VITE_API_URL
- [ ] VITE_GOOGLE_CLIENT_ID (optional)

---

## 🆘 Getting Help

If you encounter issues:
1. Check console logs in both API and Client terminals
2. Check browser console (F12) for errors
3. Verify all environment variables are set correctly
4. Ensure MongoDB is running
5. Check network tab in browser DevTools for failed requests

---

**Last Updated**: December 2024
**Status**: ✅ Ready for Development
