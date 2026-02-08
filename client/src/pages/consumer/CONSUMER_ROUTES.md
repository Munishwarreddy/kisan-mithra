# Consumer Section Routes

Add these routes to your React Router configuration:

```jsx
// In your App.jsx or routes configuration file

import ConsumerDashboardPage from "./pages/consumer/DashboardPage";
import WishlistPage from "./pages/consumer/WishlistPage";
import RecommendationsPage from "./pages/consumer/RecommendationsPage";
import SavedFarmersPage from "./pages/consumer/SavedFarmersPage";
import OrderHistoryPage from "./pages/consumer/OrderHistoryPage";
import NotificationsPage from "./pages/consumer/NotificationsPage";
import SubscriptionPage from "./pages/consumer/SubscriptionPage";

// Add these routes inside your ConsumerRoute wrapper:
<Route path="/consumer/dashboard" element={<ConsumerDashboardPage />} />
<Route path="/consumer/wishlist" element={<WishlistPage />} />
<Route path="/consumer/recommendations" element={<RecommendationsPage />} />
<Route path="/consumer/saved-farmers" element={<SavedFarmersPage />} />
<Route path="/consumer/order-history" element={<OrderHistoryPage />} />
<Route path="/consumer/notifications" element={<NotificationsPage />} />
<Route path="/consumer/subscriptions" element={<SubscriptionPage />} />
```

## Features Added:

### 1. **Enhanced Dashboard** (`/consumer/dashboard`)
- Quick stats overview (orders, cart, pending, completed)
- Quick action cards for all consumer features
- Recent orders table
- Beautiful gradient design with hover effects

### 2. **Wishlist** (`/consumer/wishlist`)
- Save favorite products
- Add to cart from wishlist
- Remove items
- Clear all functionality
- Persistent storage using localStorage

### 3. **Recommendations** (`/consumer/recommendations`)
- Trending products
- Personalized based on order history
- Organic products section
- Seasonal favorites
- Smart product suggestions

### 4. **Saved Farmers** (`/consumer/saved-farmers`)
- Follow favorite farmers
- Quick access to farmer profiles
- View farmer products
- Organic farmer badges
- Rating display

### 5. **Order History** (`/consumer/order-history`)
- Advanced filtering (status, date range, search)
- Export to CSV functionality
- Detailed order information
- Reorder capability
- Beautiful status badges

### 6. **Notifications** (`/consumer/notifications`)
- Email, SMS, and push notification preferences
- Order updates toggle
- New products alerts
- Price drop notifications
- Promotions and newsletter settings
- Save preferences to localStorage

### 7. **Subscriptions** (`/consumer/subscriptions`)
- Recurring product deliveries
- Pause/resume subscriptions
- Modify delivery schedule
- Cancel subscriptions
- Savings calculator
- Next delivery tracking
- 10% subscriber discount

## Helper Functions Needed:

### For Wishlist Feature:
Add these functions to product pages:

```jsx
// Add to wishlist
const addToWishlist = (product) => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
  if (!wishlist.find(item => item._id === product._id)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    toast.success("Added to wishlist!");
  }
};

// Check if in wishlist
const isInWishlist = (productId) => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
  return wishlist.some(item => item._id === productId);
};
```

### For Saved Farmers Feature:
Add these functions to farmer pages:

```jsx
// Save farmer
const saveFarmer = (farmer) => {
  const saved = JSON.parse(localStorage.getItem("savedFarmers") || "[]");
  if (!saved.find(f => f._id === farmer._id)) {
    saved.push(farmer);
    localStorage.setItem("savedFarmers", JSON.stringify(saved));
    toast.success("Farmer saved!");
  }
};

// Check if farmer is saved
const isFarmerSaved = (farmerId) => {
  const saved = JSON.parse(localStorage.getItem("savedFarmers") || "[]");
  return saved.some(f => f._id === farmerId);
};
```

## Design Features:
- Modern gradient backgrounds
- 3D hover effects with transform
- Smooth transitions
- Responsive grid layouts
- Beautiful color schemes
- Icon integration
- Shadow effects
- Rounded corners (rounded-2xl)
- Consistent spacing
- Mobile-first approach

## Next Steps:
1. Add these routes to your App.jsx
2. Update navigation to include consumer section links
3. Add wishlist/save buttons to product and farmer cards
4. Test all features
5. Consider adding backend API endpoints for subscriptions
