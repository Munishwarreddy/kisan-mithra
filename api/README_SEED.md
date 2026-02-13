# Database Seeding Instructions

## Prerequisites
Make sure MongoDB is running on your system before running the seed script.

### Start MongoDB (Windows)
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or start manually
mongod --dbpath="C:\data\db"
```

### Start MongoDB (Mac/Linux)
```bash
# If MongoDB is installed as a service
sudo systemctl start mongod

# Or start manually
mongod --dbpath=/data/db
```

## Running the Enhanced Seed Script

This script will create:
- **10 farmers from Andhra Pradesh** with different crops (Rice, Chillies, Turmeric, Cotton, Groundnut, Mango, Tomato, Banana, Sugarcane, Pulses)
- **10 farmers from Telangana** with different crops (Rice, Maize, Cotton, Soybean, Vegetables, Turmeric, Chillies, Mango, Groundnut, Grapes)
- **20 products** across 5 categories:
  - Vegetables (5 products): Tomatoes, Green Chillies, Brinjal, Onions, Potatoes
  - Fruits (5 products): Alphonso Mangoes, Bananas, Pomegranate, Grapes, Guava
  - Grains (4 products): Basmati Rice, Sona Masoori Rice, Maize, Jowar
  - Pulses (3 products): Toor Dal, Moong Dal, Chana Dal
  - Spices (3 products): Turmeric Powder, Red Chilli Powder, Fresh Ginger

### Run the seed script:
```bash
cd api
node seedDataEnhanced.js
```

## Login Credentials

After seeding, you can login with:

**Password for all users:** `farmer123`

### Andhra Pradesh Farmers:
- venkata.ramana@kisanmithra.com (Rice)
- lakshmi.narayana@kisanmithra.com (Chillies)
- srinivasa.rao@kisanmithra.com (Turmeric)
- rama.krishna@kisanmithra.com (Cotton)
- subba.rao@kisanmithra.com (Groundnut)
- venkateswara.rao@kisanmithra.com (Mango)
- narasimha.murthy@kisanmithra.com (Tomato)
- prasad.reddy@kisanmithra.com (Banana)
- ramesh.babu@kisanmithra.com (Sugarcane)
- satya.narayana@kisanmithra.com (Pulses)

### Telangana Farmers:
- krishna.reddy@kisanmithra.com (Rice)
- rajesh.kumar@kisanmithra.com (Maize)
- mahesh.goud@kisanmithra.com (Cotton)
- suresh.naik@kisanmithra.com (Soybean)
- ravi.teja@kisanmithra.com (Vegetables)
- balaji.rao@kisanmithra.com (Turmeric)
- venkat.swamy@kisanmithra.com (Chillies)
- anand.kumar@kisanmithra.com (Mango)
- prakash.goud@kisanmithra.com (Groundnut)
- sai.kumar@kisanmithra.com (Grapes)

### Test Consumers:
- consumer1@kisanmithra.com
- consumer2@kisanmithra.com
- consumer3@kisanmithra.com
- consumer4@kisanmithra.com
- consumer5@kisanmithra.com

## Troubleshooting

If you get a connection error:
1. Make sure MongoDB is running
2. Check if MongoDB is running on the default port (27017)
3. Verify your MONGO_URI in the .env file

If you want to re-seed the database:
- The script automatically clears existing data before seeding
- Just run the command again: `node seedDataEnhanced.js`
