# 🗄️ MongoDB Setup & Data Seeding Guide

## Current Situation

The seed script (`api/seedData.js`) is ready to create:
- ✅ 50 farmers with profiles
- ✅ 50 agricultural products
- ✅ 5 test consumers
- ✅ Product categories

However, MongoDB needs to be running first.

---

## 🚀 Option 1: Install MongoDB Locally (Recommended)

### For Windows:

1. **Download MongoDB Community Server**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and run the installer

2. **Install MongoDB**
   - Choose "Complete" installation
   - Install as a Service (recommended)
   - Install MongoDB Compass (GUI tool)

3. **Verify Installation**
   ```bash
   # Open Command Prompt
   mongod --version
   ```

4. **Start MongoDB Service**
   ```bash
   # MongoDB should start automatically as a service
   # If not, run:
   net start MongoDB
   ```

5. **Run the Seed Script**
   ```bash
   cd api
   node seedData.js
   ```

---

## 🌐 Option 2: Use MongoDB Atlas (Cloud - Free)

### Setup MongoDB Atlas:

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create a Cluster**
   - Choose FREE tier (M0)
   - Select region closest to you
   - Click "Create Cluster"

3. **Setup Database Access**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Create username and password
   - Set privileges to "Read and write to any database"

4. **Setup Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Confirm

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:<password>@cluster.mongodb.net/`

6. **Update .env File**
   ```env
   # In api/.env
   MONGO_URI=mongodb+srv://username:yourpassword@cluster.mongodb.net/kisanmithra?retryWrites=true&w=majority
   ```
   Replace:
   - `username` with your database username
   - `yourpassword` with your database password

7. **Run the Seed Script**
   ```bash
   cd api
   node seedData.js
   ```

---

## 🎯 Option 3: Use Demo Data (Quick Test)

If you just want to test the consumer features without setting up MongoDB, you can use the demo data script I provided in `HOW_TO_SEE_CONSUMER_FEATURES.md`.

### Quick Demo Setup:

1. **Login as Consumer**
   - Register a new consumer account
   - Or use existing consumer credentials

2. **Add Demo Data**
   - Open browser console (F12)
   - Copy and paste this:

```javascript
// Add wishlist items
localStorage.setItem('wishlist', JSON.stringify([
  {
    _id: '1',
    name: 'Fresh Tomatoes',
    price: 40,
    unit: 'kg',
    image: 'https://via.placeholder.com/400x300?text=Tomatoes',
    description: 'Farm-fresh red tomatoes',
    isOrganic: true
  },
  {
    _id: '2',
    name: 'Basmati Rice',
    price: 120,
    unit: 'kg',
    image: 'https://via.placeholder.com/400x300?text=Rice',
    description: 'Premium long-grain rice',
    isOrganic: true
  },
  {
    _id: '3',
    name: 'Fresh Spinach',
    price: 25,
    unit: 'bunch',
    image: 'https://via.placeholder.com/400x300?text=Spinach',
    description: 'Organic spinach leaves',
    isOrganic: true
  },
  {
    _id: '4',
    name: 'Onions',
    price: 35,
    unit: 'kg',
    image: 'https://via.placeholder.com/400x300?text=Onions',
    description: 'Fresh red onions',
    isOrganic: false
  },
  {
    _id: '5',
    name: 'Potatoes',
    price: 25,
    unit: 'kg',
    image: 'https://via.placeholder.com/400x300?text=Potatoes',
    description: 'Farm-fresh potatoes',
    isOrganic: false
  }
]));

// Add saved farmers
localStorage.setItem('savedFarmers', JSON.stringify([
  {
    _id: '1',
    name: 'Ramesh Kumar',
    location: 'Punjab, India',
    rating: 4.8,
    reviewCount: 45,
    isOrganic: true,
    bio: 'Experienced organic farmer with 20 years of expertise in rice and wheat cultivation',
    profileImage: 'https://via.placeholder.com/400x300?text=Farmer+Ramesh'
  },
  {
    _id: '2',
    name: 'Suresh Patel',
    location: 'Gujarat, India',
    rating: 4.6,
    reviewCount: 32,
    isOrganic: false,
    bio: 'Specializing in vegetables and grains with modern farming techniques',
    profileImage: 'https://via.placeholder.com/400x300?text=Farmer+Suresh'
  },
  {
    _id: '3',
    name: 'Mahesh Sharma',
    location: 'Maharashtra, India',
    rating: 4.9,
    reviewCount: 67,
    isOrganic: true,
    bio: 'Organic farming specialist focusing on fruits and vegetables',
    profileImage: 'https://via.placeholder.com/400x300?text=Farmer+Mahesh'
  }
]));

console.log('✅ Demo data added! Refresh the page.');
location.reload();
```

3. **Navigate to Features**
   - Wishlist: http://localhost:5174/consumer/wishlist
   - Saved Farmers: http://localhost:5174/consumer/saved-farmers

---

## 📊 What the Seed Script Creates

When you run `node seedData.js` successfully, it will create:

### Categories (11):
- Grains
- Pulses
- Vegetables
- Leafy Greens
- Fruits
- Spices
- Oilseeds
- Sugarcane
- Dairy
- Honey
- Nuts

### Farmers (50):
- Names: Ramesh Kumar, Suresh Patel, Rajesh Singh, etc.
- Locations: Punjab, Haryana, UP, Maharashtra, Karnataka, etc.
- Each with a farmer profile
- Email: farmer1@kisanmithra.com to farmer50@kisanmithra.com
- Password: farmer123

### Products (50):
- Basmati Rice, Wheat, Jowar, Bajra, Ragi
- Toor Dal, Moong Dal, Chana Dal, Masoor Dal, Urad Dal
- Tomatoes, Onions, Potatoes, Cauliflower, Cabbage
- Spinach, Fenugreek, Coriander, Mint, Curry Leaves
- Mangoes, Bananas, Pomegranate, Guava, Papaya
- Green Chillies, Ginger, Garlic, Turmeric
- Groundnuts, Sesame Seeds, Mustard Seeds
- Sugarcane, Jaggery
- Fresh Milk, Desi Ghee, Honey
- Almonds, Cashews, Walnuts
- And more...

### Consumers (5):
- Email: consumer1@kisanmithra.com to consumer5@kisanmithra.com
- Password: farmer123

---

## 🔧 Troubleshooting

### Error: "MongooseError: Operation buffering timed out"
**Cause:** MongoDB is not running
**Solution:** 
1. Install MongoDB (Option 1 or 2 above)
2. Make sure MongoDB service is running
3. Check connection string in `.env`

### Error: "MongoServerError: Authentication failed"
**Cause:** Wrong username/password in connection string
**Solution:** 
1. Check MongoDB Atlas credentials
2. Update `.env` with correct credentials
3. Make sure to replace `<password>` with actual password

### Error: "MongoNetworkError: connect ECONNREFUSED"
**Cause:** MongoDB service not running
**Solution:**
```bash
# Windows
net start MongoDB

# Or check if MongoDB is running
tasklist | findstr mongod
```

### Seed Script Runs But No Data
**Cause:** Wrong database name or connection
**Solution:**
1. Check MongoDB Compass or Atlas to verify database
2. Make sure database name is `kisanmithra`
3. Check if collections were created

---

## ✅ Verification Steps

After running the seed script successfully:

1. **Check Console Output**
   ```
   🎉 Database seeding completed successfully!
   
   📊 Summary:
      - Categories: 11
      - Farmers: 50
      - Products: 50
      - Consumers: 5
   ```

2. **Check MongoDB**
   - Open MongoDB Compass
   - Connect to your database
   - You should see:
     - `users` collection (55 documents)
     - `products` collection (50 documents)
     - `categories` collection (11 documents)
     - `farmerprofiles` collection (50 documents)

3. **Test Login**
   - Go to http://localhost:5174/login
   - Try: farmer1@kisanmithra.com / farmer123
   - Try: consumer1@kisanmithra.com / farmer123

4. **Check Products Page**
   - Go to http://localhost:5174/products
   - You should see 50 products

5. **Check Farmers Page**
   - Go to http://localhost:5174/farmers
   - You should see 50 farmers

---

## 🎯 Recommended Approach

For quick testing of consumer features:
1. ✅ **Use Option 3** (Demo Data) - Fastest, no MongoDB needed
2. ✅ **Navigate to consumer pages** using the guide
3. ✅ **Test all features** with demo data

For full application testing:
1. ✅ **Setup MongoDB Atlas** (Option 2) - Free and easy
2. ✅ **Run seed script** to populate database
3. ✅ **Login and test** all features with real data

---

## 📞 Need Help?

If you encounter issues:
1. Check the error message carefully
2. Verify MongoDB is running
3. Check connection string in `.env`
4. Try the demo data approach first
5. Review the troubleshooting section

---

**Good luck! 🚀**
