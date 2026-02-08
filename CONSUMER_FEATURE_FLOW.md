# 🔄 Consumer Feature Flow Diagram

## User Journey Through Consumer Features

```
┌─────────────────────────────────────────────────────────────┐
│                    CONSUMER DASHBOARD                        │
│                  /consumer/dashboard                         │
│                                                              │
│  📊 Stats Overview                                          │
│  ├─ Total Orders                                            │
│  ├─ Cart Items                                              │
│  ├─ Pending Orders                                          │
│  └─ Completed Orders                                        │
│                                                              │
│  🎯 Quick Actions                                           │
│  ├─ Browse Products ──────────────┐                        │
│  ├─ My Wishlist ──────────────────┼──────┐                │
│  ├─ For You (Recommendations) ────┼──────┼────┐           │
│  └─ Saved Farmers ────────────────┼──────┼────┼───┐       │
│                                    │      │    │   │       │
│  📋 Recent Orders Table            │      │    │   │       │
└────────────────────────────────────┼──────┼────┼───┼───────┘
                                     │      │    │   │
                    ┌────────────────┘      │    │   │
                    │                       │    │   │
                    ▼                       │    │   │
         ┌──────────────────────┐          │    │   │
         │   PRODUCTS PAGE      │          │    │   │
         │   /products          │          │    │   │
         │                      │          │    │   │
         │  🛒 Browse Products  │          │    │   │
         │  ❤️  Add to Wishlist ├──────────┘    │   │
         │  🛒 Add to Cart      │               │   │
         │  👨‍🌾 View Farmer     ├───────────────┼───┼──┐
         └──────────────────────┘               │   │  │
                                                │   │  │
                    ┌───────────────────────────┘   │  │
                    │                               │  │
                    ▼                               │  │
         ┌──────────────────────┐                  │  │
         │   WISHLIST PAGE      │                  │  │
         │   /consumer/wishlist │                  │  │
         │                      │                  │  │
         │  ❤️  Saved Products  │                  │  │
         │  🛒 Add to Cart      │                  │  │
         │  🗑️  Remove Items    │                  │  │
         │  🧹 Clear All        │                  │  │
         └──────────────────────┘                  │  │
                                                   │  │
                    ┌──────────────────────────────┘  │
                    │                                 │
                    ▼                                 │
         ┌──────────────────────┐                    │
         │  RECOMMENDATIONS     │                    │
         │  /consumer/          │                    │
         │  recommendations     │                    │
         │                      │                    │
         │  🔥 Trending         │                    │
         │  ⭐ Based on History │                    │
         │  🌱 Organic Products │                    │
         │  🌾 Seasonal Items   │                    │
         └──────────────────────┘                    │
                                                     │
                    ┌────────────────────────────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │  SAVED FARMERS       │
         │  /consumer/          │
         │  saved-farmers       │
         │                      │
         │  👨‍🌾 Followed Farmers │
         │  📍 Location Info    │
         │  ⭐ Ratings          │
         │  🛒 View Products    │
         └──────┬───────────────┘
                │
                ▼
         ┌──────────────────────┐
         │  FARMER PROFILE      │
         │  /farmers/:id        │
         │                      │
         │  📝 Bio & Info       │
         │  🌾 Products List    │
         │  ⭐ Reviews          │
         │  💬 Message Farmer   │
         └──────────────────────┘
                │
                ▼
         ┌──────────────────────┐
         │   SHOPPING CART      │
         │   /cart              │
         │                      │
         │  🛒 Cart Items       │
         │  💰 Total Amount     │
         │  ✅ Checkout         │
         └──────┬───────────────┘
                │
                ▼
         ┌──────────────────────┐
         │   CHECKOUT PAGE      │
         │   /checkout          │
         │                      │
         │  📦 Order Summary    │
         │  📍 Delivery Address │
         │  💳 Payment Method   │
         │  ✅ Place Order      │
         └──────┬───────────────┘
                │
                ▼
         ┌──────────────────────┐
         │  ORDER CONFIRMATION  │
         │                      │
         │  ✅ Order Placed     │
         │  📧 Email Sent       │
         │  🔔 Notification     │
         └──────┬───────────────┘
                │
                ▼
         ┌──────────────────────┐
         │  ORDER HISTORY       │
         │  /consumer/          │
         │  order-history       │
         │                      │
         │  🔍 Search Orders    │
         │  🎯 Filter by Status │
         │  📅 Filter by Date   │
         │  📥 Export CSV       │
         │  🔄 Reorder          │
         └──────────────────────┘
```

## Feature Interconnections

```
┌─────────────────────────────────────────────────────────────┐
│                    CONSUMER ECOSYSTEM                        │
└─────────────────────────────────────────────────────────────┘

    WISHLIST ←──────────→ PRODUCTS
       │                     │
       │                     ▼
       │                  CART ──→ CHECKOUT ──→ ORDERS
       │                     │                     │
       ▼                     │                     ▼
  RECOMMENDATIONS            │              ORDER HISTORY
       │                     │                     │
       │                     │                     │
       └─────────────────────┴─────────────────────┘
                             │
                             ▼
                    SAVED FARMERS ←──→ FARMERS
                             │
                             ▼
                       SUBSCRIPTIONS
                             │
                             ▼
                      RECURRING ORDERS
```

## Settings & Preferences Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  NOTIFICATIONS SETTINGS                      │
│                  /consumer/notifications                     │
│                                                              │
│  📧 Email Notifications      [ON/OFF]                       │
│  🔔 Push Notifications       [ON/OFF]                       │
│  📱 SMS Notifications        [ON/OFF]                       │
│                                                              │
│  Notification Types:                                        │
│  ├─ Order Updates           [ON/OFF]                       │
│  ├─ New Products            [ON/OFF]                       │
│  ├─ Price Drops             [ON/OFF]                       │
│  ├─ Promotions              [ON/OFF]                       │
│  └─ Newsletter              [ON/OFF]                       │
│                                                              │
│  💾 Save Preferences                                        │
└─────────────────────────────────────────────────────────────┘
                             │
                             ▼
                    localStorage.setItem()
                             │
                             ▼
                    Preferences Saved ✅
```

## Subscription Lifecycle

```
┌─────────────────────────────────────────────────────────────┐
│                  SUBSCRIPTION FLOW                           │
└─────────────────────────────────────────────────────────────┘

    Browse Products
         │
         ▼
    Select Product
         │
         ▼
    Click "Subscribe"
         │
         ▼
    ┌─────────────────────┐
    │ Choose Frequency:   │
    │ ├─ Daily            │
    │ ├─ Weekly           │
    │ ├─ Bi-weekly        │
    │ └─ Monthly          │
    └──────┬──────────────┘
           │
           ▼
    Set Quantity
           │
           ▼
    Confirm Subscription
           │
           ▼
    ┌─────────────────────┐
    │ Subscription Active │
    │ Status: ACTIVE      │
    │ 💰 Save 10%         │
    └──────┬──────────────┘
           │
           ├──→ Pause ──→ Status: PAUSED
           │
           ├──→ Modify ──→ Update Details
           │
           └──→ Cancel ──→ Status: CANCELLED
```

## Data Storage Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA STORAGE                              │
└─────────────────────────────────────────────────────────────┘

    REDUX STORE                    LOCAL STORAGE
    ├─ auth                        ├─ wishlist
    │  ├─ user                     │  └─ [products]
    │  └─ token                    │
    ├─ orders                      ├─ savedFarmers
    │  ├─ orders[]                 │  └─ [farmers]
    │  └─ loading                  │
    ├─ products                    ├─ notificationPreferences
    │  ├─ products[]               │  ├─ emailNotifications
    │  └─ loading                  │  ├─ pushNotifications
    ├─ cart                        │  ├─ orderUpdates
    │  ├─ cartItems[]              │  └─ ...
    │  └─ totalAmount              │
    └─ farmers                     └─ subscriptions (future)
       ├─ farmers[]                   └─ [subscriptions]
       └─ loading
```

## User Actions & Outcomes

```
┌─────────────────────────────────────────────────────────────┐
│                    ACTION → OUTCOME                          │
└─────────────────────────────────────────────────────────────┘

❤️  Add to Wishlist
    └─→ Product saved in localStorage
        └─→ Accessible from /consumer/wishlist
            └─→ Can add to cart later

👨‍🌾 Save Farmer
    └─→ Farmer saved in localStorage
        └─→ Accessible from /consumer/saved-farmers
            └─→ Quick access to farmer's products

🔔 Toggle Notification
    └─→ Preference saved in localStorage
        └─→ Controls what notifications you receive
            └─→ Can be updated anytime

📦 Create Subscription
    └─→ Recurring order scheduled
        └─→ Automatic delivery at set intervals
            └─→ 10% discount applied
                └─→ Can pause/modify/cancel

🔍 Filter Orders
    └─→ Orders filtered by criteria
        └─→ Search by ID or product
            └─→ Filter by status or date
                └─→ Export to CSV

⭐ View Recommendations
    └─→ Personalized product suggestions
        └─→ Based on order history
            └─→ Trending & seasonal items
                └─→ Quick add to cart
```

## Mobile vs Desktop Experience

```
┌─────────────────────────────────────────────────────────────┐
│                    RESPONSIVE DESIGN                         │
└─────────────────────────────────────────────────────────────┘

MOBILE (< 768px)              DESKTOP (> 1024px)
├─ Single column              ├─ Multi-column grids
├─ Stacked cards              ├─ Side-by-side layout
├─ Hamburger menu             ├─ Full navigation
├─ Touch-friendly             ├─ Hover effects
└─ Simplified stats           └─ Detailed dashboards

TABLET (768px - 1024px)
├─ 2-column grids
├─ Balanced layout
├─ Hybrid navigation
└─ Optimized spacing
```

---

## 🎯 Key Takeaways

1. **Seamless Navigation** - All features interconnected
2. **Data Persistence** - localStorage + Redux
3. **User Control** - Manage preferences easily
4. **Responsive Design** - Works on all devices
5. **Intuitive Flow** - Natural user journey
6. **Feature Rich** - 7 comprehensive pages
7. **Production Ready** - Fully implemented

---

**The consumer section is now a complete ecosystem! 🚀**
