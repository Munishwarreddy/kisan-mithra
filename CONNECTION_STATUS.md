# API-Client Connection Status ✅

## Fixed Issues

### 1. MongoDB Connection String Error (FIXED ✅)
**Problem**: Test files were using `process.env.MONGODB_URI` but `.env` file had `MONGO_URI`

**Files Fixed**:
- ✅ `api/test-notification-service.js` - Changed MONGODB_URI → MONGO_URI
- ✅ `api/test-order-completion-simple.js` - Changed MONGODB_URI → MONGO_URI  
- ✅ `api/test-order-completion.js` - Changed MONGODB_URI → MONGO_URI

**Verification**: All test files now correctly use `process.env.MONGO_URI`

---

## Connection Configuration

### API Configuration (Port 5000)
**File**: `api/.env`
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/kisanmithra
JWT_SECRET=your_jwt_secret_key_here_please_change_this_in_production
JWT_EXPIRE=90d
NODE_ENV=development

# Stripe Payment Gateway
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

### Client Configuration (Port 5173)
**File**: `client/.env`
```env
VITE_BACKEND_URL=http://localhost:5000
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
```

### CORS Configuration
**File**: `api/server.js`
```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'https://vercel.app'],
  credentials: true
}));
```

✅ Client origin (localhost:5173) is whitelisted in CORS

---

## How to Start Development

### Option 1: Quick Start (Windows)
```bash
# Double-click or run:
start-dev.bat
```

### Option 2: Manual Start
```bash
# Terminal 1 - Start API
cd api
npm install
npm start

# Terminal 2 - Start Client
cd client
npm install
npm run dev
```

### Option 3: Separate Terminals
```bash
# API Terminal
cd api && npm start

# Client Terminal  
cd client && npm run dev
```

---

## Connection Verification

### 1. API Health Check
Once API is running, visit:
- http://localhost:5000/api/health (should return server status)

### 2. Client Connection
Once client is running, visit:
- http://localhost:5173 (should load the homepage)

### 3. Test API Connection from Client
Open browser console on http://localhost:5173 and run:
```javascript
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)
```

Should return: `{ status: 'ok', message: 'Server is running' }`

---

## API Endpoints Available

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user (requires auth)

### Products
- GET `/api/products` - Get all products (with filters)
- GET `/api/products/:id` - Get single product
- POST `/api/products` - Create product (farmer only)
- PUT `/api/products/:id` - Update product (farmer only)
- DELETE `/api/products/:id` - Delete product (farmer only)

### Orders
- GET `/api/orders` - Get user orders
- POST `/api/orders` - Create order
- PUT `/api/orders/:id/status` - Update order status

### Wishlist
- GET `/api/wishlist` - Get user wishlist
- POST `/api/wishlist` - Add to wishlist
- DELETE `/api/wishlist/:productId` - Remove from wishlist

### Saved Farmers
- GET `/api/saved-farmers` - Get saved farmers
- POST `/api/saved-farmers` - Save a farmer
- DELETE `/api/saved-farmers/:farmerId` - Unsave farmer

### Subscriptions
- GET `/api/subscriptions` - Get user subscriptions
- POST `/api/subscriptions` - Create subscription
- PUT `/api/subscriptions/:id` - Update subscription
- DELETE `/api/subscriptions/:id` - Cancel subscription

### Contracts
- GET `/api/contracts` - Get user contracts
- POST `/api/contracts` - Create contract proposal
- PUT `/api/contracts/:id/accept` - Accept contract
- PUT `/api/contracts/:id/reject` - Reject contract

### Reviews
- GET `/api/reviews/product/:productId` - Get product reviews
- POST `/api/reviews` - Create review
- PUT `/api/reviews/:id` - Update review
- DELETE `/api/reviews/:id` - Delete review

### Notifications
- GET `/api/notifications` - Get user notifications
- PUT `/api/notifications/:id/read` - Mark as read
- PUT `/api/notifications/read-all` - Mark all as read

### Messages (Real-time via Socket.IO)
- GET `/api/messages/:conversationId` - Get conversation messages
- POST `/api/messages` - Send message
- Socket events: `message:send`, `message:receive`, `message:read`

### Search & Filters
- GET `/api/search` - Advanced search (products, farmers)
- GET `/api/products?category=...&minPrice=...&maxPrice=...` - Filter products

### Payment
- POST `/api/payment/create-intent` - Create Stripe payment intent
- POST `/api/payment/webhook` - Stripe webhook handler

### Admin
- GET `/api/admin/stats` - Dashboard statistics
- GET `/api/admin/users` - Get all users
- GET `/api/admin/products` - Get all products
- GET `/api/admin/orders` - Get all orders
- DELETE `/api/admin/users/:id` - Delete user
- DELETE `/api/admin/products/:id` - Delete product

---

## Troubleshooting

### Issue: "Cannot connect to API"
**Solution**: 
1. Ensure API is running on port 5000
2. Check `client/.env` has `VITE_BACKEND_URL=http://localhost:5000`
3. Verify CORS settings in `api/server.js`

### Issue: "MongoDB connection failed"
**Solution**:
1. Ensure MongoDB is installed and running
2. Check `api/.env` has correct `MONGO_URI`
3. Start MongoDB: `mongod` or use MongoDB Compass

### Issue: "Port already in use"
**Solution**:
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in api/.env
PORT=5001
```

---

## All Changes Committed ✅

```bash
Commit: "fix: Correct MongoDB connection string in test files (MONGODB_URI -> MONGO_URI) and add development startup scripts"

Files Changed:
- api/test-notification-service.js (FIXED)
- api/test-order-completion-simple.js (FIXED)
- api/test-order-completion.js (FIXED)
- START_GUIDE.md (NEW)
- start-dev.bat (NEW)
- DEPLOYMENT_SUMMARY.md (NEW)
```

---

## Next Steps

1. **Start Development Servers**
   ```bash
   # Run the batch file or start manually
   start-dev.bat
   ```

2. **Test the Connection**
   - Visit http://localhost:5173
   - Register a new account
   - Test features (products, wishlist, orders, etc.)

3. **Configure Stripe (Optional)**
   - Get API keys from https://dashboard.stripe.com/apikeys
   - Update `api/.env` with real Stripe keys
   - Test payment flow

4. **Configure Google OAuth (Optional)**
   - Get client ID from Google Cloud Console
   - Update `client/.env` with `VITE_GOOGLE_CLIENT_ID`
   - Test Google sign-in

---

## Status: READY FOR DEVELOPMENT ✅

All connection issues have been fixed. The API and Client are properly configured to communicate with each other.
