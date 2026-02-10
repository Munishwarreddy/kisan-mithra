# Design Document: Enhanced E-Commerce Platform

## Overview

The KisanMithra enhanced e-commerce platform is a comprehensive farmer-to-consumer marketplace built on React + TypeScript (frontend) and Node.js + Express + MongoDB (backend). This design transforms the existing basic implementation into a content-rich, modern e-commerce experience that clearly communicates the platform's mission to eliminate middlemen, empower farmers, and provide consumers with fresh, locally-grown produce.

### Design Goals

1. **Content-Rich Experience**: Transform all pages from basic layouts to comprehensive, lengthy pages with detailed information
2. **Mission Communication**: Clearly articulate the platform's value proposition throughout the user journey
3. **Visual Excellence**: Integrate Figma design assets for professional, consistent visual design
4. **Advanced E-Commerce**: Implement modern marketplace features (subscriptions, contracts, recommendations, reviews)
5. **Performance**: Maintain fast load times despite rich content and 3D animations
6. **Mobile-First**: Ensure seamless experience across all device sizes
7. **Scalability**: Design for growth in users, products, and transactions

### Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Redux Toolkit, React Router, Framer Motion (3D animations)
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT authentication
- **Additional Libraries**: Axios (HTTP), React Query (data fetching), date-fns (date handling), react-toastify (notifications)
- **Image Handling**: Multer (uploads), Sharp (optimization), Cloudinary or S3 (storage)
- **Payment Integration**: Stripe or Razorpay for payment processing
- **Real-time**: Socket.io for messaging and notifications

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (React + TS)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  Components  │  │  Redux Store │      │
│  │  (Routes)    │  │   (Reusable) │  │   (State)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                           │                                  │
│                    ┌──────▼──────┐                          │
│                    │  API Client │                          │
│                    │   (Axios)   │                          │
│                    └──────┬──────┘                          │
└───────────────────────────┼──────────────────────────────────┘
                            │ HTTPS/REST
┌───────────────────────────▼──────────────────────────────────┐
│                  API Server (Node + Express)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Routes     │  │ Controllers  │  │  Middleware  │      │
│  │  (Endpoints) │  │  (Business)  │  │   (Auth)     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                           │                                  │
│                    ┌──────▼──────┐                          │
│                    │   Models    │                          │
│                    │  (Mongoose) │                          │
│                    └──────┬──────┘                          │
└───────────────────────────┼──────────────────────────────────┘
                            │
┌───────────────────────────▼──────────────────────────────────┐
│                    MongoDB Database                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  Users   │ │ Products │ │  Orders  │ │ Messages │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└──────────────────────────────────────────────────────────────┘
```


### Frontend Architecture

The frontend follows a component-based architecture with clear separation of concerns:

**Page Components** (Route-level components):
- Render full page layouts
- Fetch data using React Query hooks
- Compose smaller components
- Handle page-specific state

**Reusable Components**:
- ProductCard, FarmerCard, OrderItem, MessageItem
- Navigation, Footer, Layout wrappers
- Form components with validation
- Modal dialogs and overlays

**State Management** (Redux Toolkit):
- Auth state (user, token, role)
- Cart state (items, quantities, totals)
- UI state (modals, notifications, loading)
- Cached data (products, farmers, categories)

**Routing Strategy**:
- Public routes: Home, About, Products, Farmers, Product Detail, Farmer Detail
- Protected routes: Dashboard, Orders, Messages, Profile
- Role-based routes: Consumer Dashboard, Farmer Dashboard, Admin Dashboard
- Lazy loading for code splitting

### Backend Architecture

The backend follows MVC pattern with additional middleware layers:

**Routes Layer**:
- Define API endpoints
- Apply middleware (auth, validation, rate limiting)
- Map to controller functions

**Controllers Layer**:
- Handle request/response
- Validate input data
- Call business logic
- Format responses
- Handle errors

**Models Layer**:
- Define MongoDB schemas
- Implement validation rules
- Define relationships
- Add virtual fields and methods

**Middleware**:
- Authentication (JWT verification)
- Authorization (role-based access)
- Input validation
- Error handling
- Rate limiting
- File upload handling

### Data Flow Patterns

**Read Operations**:
1. User action triggers API call
2. React Query checks cache
3. If cache miss, fetch from API
4. API authenticates request
5. Controller queries database
6. Data returned and cached
7. UI updates with new data

**Write Operations**:
1. User submits form
2. Client-side validation
3. API call with data
4. Server-side validation
5. Database update
6. Cache invalidation
7. Success response
8. UI update and notification

**Real-time Updates** (Messages, Notifications):
1. Client connects via Socket.io
2. Server authenticates socket
3. Client joins relevant rooms
4. Events broadcast to rooms
5. Clients receive and display updates

## Components and Interfaces

### Frontend Components

#### Page Components

**HomePage**
- Purpose: Multi-section landing page communicating platform mission
- Sections: Hero, How It Works, Features, Impact Statistics, Testimonials, Farmer Stories, CTAs
- Props: None (fetches featured data)
- State: Featured farmers, testimonials, statistics
- Figma Integration: Hero images, section backgrounds, feature icons

**ProductsPage**
- Purpose: Browse all products with filtering and search
- Features: Grid layout, filters (category, price, location, farming practice), sorting, search
- Props: None (uses URL params for filters)
- State: Products list, filters, sort order, search query
- Components: ProductCard, FilterSidebar, SearchBar, SortDropdown

**ProductDetailPage**
- Purpose: Comprehensive product information
- Sections: Product info, farmer profile summary, farming practices, nutrition, reviews, related products
- Props: productId (from route)
- State: Product data, reviews, related products
- Components: ImageGallery, FarmerSummary, ReviewList, AddToCartButton, AddToWishlistButton

**FarmersPage**
- Purpose: Browse all farmers
- Features: Grid layout, filters (location, certifications, products), search
- Props: None
- State: Farmers list, filters, search query
- Components: FarmerCard, FilterSidebar, SearchBar

**FarmerDetailPage**
- Purpose: Comprehensive farmer profile
- Sections: Farmer info, farm details, certifications, product catalog, reviews, impact stats
- Props: farmerId (from route)
- State: Farmer data, products, reviews, statistics
- Components: FarmerHeader, CertificationBadges, ProductGrid, ReviewList, ContactButton

**AboutPage**
- Purpose: Platform mission, vision, team, impact
- Sections: Mission statement, vision, team profiles, impact stories, sustainability commitment, statistics
- Props: None
- State: Team members, impact stories, statistics
- Figma Integration: Team photos, impact visualizations

**ConsumerDashboard**
- Purpose: Personalized consumer hub
- Sections: Welcome, recommendations, active subscriptions, recent orders, saved farmers, wishlist, notifications
- Props: None (uses auth state)
- State: Dashboard data (recommendations, subscriptions, orders, saved farmers, wishlist)
- Components: RecommendationCard, SubscriptionCard, OrderSummary, FarmerCard, ProductCard

**OrderHistoryPage**
- Purpose: View all past orders
- Features: List view, filters (date, status, farmer), order details, reorder, review
- Props: None
- State: Orders list, filters
- Components: OrderItem, FilterBar, OrderDetailModal

**WishlistPage**
- Purpose: View saved products
- Features: Grid view, availability status, add to cart, remove
- Props: None
- State: Wishlist items
- Components: ProductCard, RemoveButton, AddToCartButton

**SavedFarmersPage**
- Purpose: View bookmarked farmers
- Features: Grid view, quick links to profiles and products
- Props: None
- State: Saved farmers list
- Components: FarmerCard, RemoveButton

**SubscriptionPage**
- Purpose: Manage recurring orders
- Features: List view, subscription details, pause/modify/cancel
- Props: None
- State: Subscriptions list
- Components: SubscriptionCard, ManageSubscriptionModal

**MessagesPage**
- Purpose: Direct messaging with farmers
- Features: Conversation list, message thread, real-time updates
- Props: None (uses URL param for selected conversation)
- State: Conversations list, selected conversation, messages
- Components: ConversationList, MessageThread, MessageInput

**ContractsPage**
- Purpose: View and manage farming contracts
- Features: List view, contract details, status tracking, actions
- Props: None
- State: Contracts list, filters
- Components: ContractCard, ContractDetailModal, CreateContractForm


#### Reusable Components

**ProductCard**
```typescript
interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    image: string;
    farmer: {
      _id: string;
      name: string;
      rating: number;
    };
    category: string;
    inStock: boolean;
    farmingPractice: string;
  };
  onAddToCart?: (productId: string) => void;
  onAddToWishlist?: (productId: string) => void;
  showQuickActions?: boolean;
}
```
- Displays product image, name, price, farmer name, rating
- Optional quick actions (add to cart, add to wishlist)
- Hover effects and animations
- Click navigates to product detail

**FarmerCard**
```typescript
interface FarmerCardProps {
  farmer: {
    _id: string;
    name: string;
    location: string;
    photo: string;
    rating: number;
    totalProducts: number;
    certifications: string[];
    farmingPractice: string;
  };
  onSave?: (farmerId: string) => void;
  isSaved?: boolean;
  showActions?: boolean;
}
```
- Displays farmer photo, name, location, rating
- Shows certifications badges
- Optional save/unsave action
- Click navigates to farmer profile

**ReviewCard**
```typescript
interface ReviewCardProps {
  review: {
    _id: string;
    rating: number;
    comment: string;
    consumer: {
      name: string;
      photo?: string;
    };
    createdAt: Date;
  };
  showProductInfo?: boolean;
}
```
- Displays star rating, comment, consumer name, date
- Optional product information
- Responsive layout

**SubscriptionCard**
```typescript
interface SubscriptionCardProps {
  subscription: {
    _id: string;
    product: {
      _id: string;
      name: string;
      image: string;
    };
    farmer: {
      name: string;
    };
    frequency: 'weekly' | 'biweekly' | 'monthly';
    quantity: number;
    nextDelivery: Date;
    status: 'active' | 'paused';
  };
  onManage: (subscriptionId: string) => void;
}
```
- Displays subscription details
- Shows next delivery date
- Manage button for actions

**ContractCard**
```typescript
interface ContractCardProps {
  contract: {
    _id: string;
    product: {
      name: string;
    };
    otherParty: {
      name: string;
      role: 'farmer' | 'consumer';
    };
    quantity: number;
    duration: number;
    price: number;
    status: 'pending' | 'active' | 'completed' | 'cancelled';
    startDate: Date;
    endDate: Date;
  };
  onView: (contractId: string) => void;
  onAction?: (contractId: string, action: string) => void;
}
```
- Displays contract summary
- Status indicator
- Action buttons based on status

**FilterSidebar**
```typescript
interface FilterSidebarProps {
  filters: {
    categories?: string[];
    priceRange?: { min: number; max: number };
    locations?: string[];
    farmingPractices?: string[];
    certifications?: string[];
  };
  activeFilters: Record<string, any>;
  onFilterChange: (filterKey: string, value: any) => void;
  onClearFilters: () => void;
}
```
- Collapsible filter sections
- Checkboxes, range sliders, dropdowns
- Active filter indicators
- Clear all button

**SearchBar**
```typescript
interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  showAutocomplete?: boolean;
  suggestions?: string[];
}
```
- Text input with search icon
- Optional autocomplete dropdown
- Debounced search
- Clear button

**ImageGallery**
```typescript
interface ImageGalleryProps {
  images: string[];
  alt: string;
  aspectRatio?: string;
}
```
- Main image display
- Thumbnail navigation
- Zoom on click
- Swipe support on mobile

**Navbar**
- Logo and branding
- Navigation links (Home, Products, Farmers, About)
- Search bar
- User menu (Dashboard, Orders, Messages, Profile, Logout)
- Cart icon with count
- Mobile hamburger menu
- Role-based menu items

**Footer**
- Company information
- Quick links (About, Contact, Terms, Privacy)
- Social media links
- Newsletter signup
- Copyright notice

### Backend API Endpoints

#### Authentication Routes

```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
POST   /api/auth/logout            - Logout user
GET    /api/auth/me                - Get current user
PUT    /api/auth/update-profile    - Update user profile
PUT    /api/auth/change-password   - Change password
POST   /api/auth/forgot-password   - Request password reset
POST   /api/auth/reset-password    - Reset password with token
```

#### Product Routes

```
GET    /api/products               - Get all products (with filters, search, pagination)
GET    /api/products/:id           - Get product by ID
POST   /api/products               - Create product (farmer only)
PUT    /api/products/:id           - Update product (farmer only)
DELETE /api/products/:id           - Delete product (farmer only)
GET    /api/products/:id/reviews   - Get product reviews
POST   /api/products/:id/reviews   - Add product review (consumer only)
GET    /api/products/farmer/:id    - Get products by farmer
GET    /api/products/recommendations - Get personalized recommendations
```

#### Farmer Routes

```
GET    /api/farmers                - Get all farmers (with filters, search, pagination)
GET    /api/farmers/:id            - Get farmer profile
PUT    /api/farmers/:id            - Update farmer profile (farmer only)
GET    /api/farmers/:id/products   - Get farmer's products
GET    /api/farmers/:id/reviews    - Get farmer reviews
POST   /api/farmers/:id/save       - Save farmer (consumer only)
DELETE /api/farmers/:id/save       - Unsave farmer (consumer only)
GET    /api/farmers/saved          - Get saved farmers (consumer only)
```

#### Order Routes

```
GET    /api/orders                 - Get user's orders
GET    /api/orders/:id             - Get order by ID
POST   /api/orders                 - Create order
PUT    /api/orders/:id/status      - Update order status (farmer/admin only)
POST   /api/orders/:id/cancel      - Cancel order
GET    /api/orders/:id/tracking    - Get order tracking info
POST   /api/orders/reorder/:id     - Reorder from previous order
```

#### Subscription Routes

```
GET    /api/subscriptions          - Get user's subscriptions
GET    /api/subscriptions/:id      - Get subscription by ID
POST   /api/subscriptions          - Create subscription
PUT    /api/subscriptions/:id      - Update subscription
DELETE /api/subscriptions/:id      - Cancel subscription
POST   /api/subscriptions/:id/pause - Pause subscription
POST   /api/subscriptions/:id/resume - Resume subscription
```

#### Contract Routes

```
GET    /api/contracts              - Get user's contracts
GET    /api/contracts/:id          - Get contract by ID
POST   /api/contracts              - Create contract
PUT    /api/contracts/:id/accept   - Accept contract
PUT    /api/contracts/:id/reject   - Reject contract
PUT    /api/contracts/:id/modify   - Propose contract modification
DELETE /api/contracts/:id          - Cancel contract
```

#### Message Routes

```
GET    /api/messages/conversations - Get user's conversations
GET    /api/messages/:conversationId - Get messages in conversation
POST   /api/messages               - Send message
PUT    /api/messages/:id/read      - Mark message as read
DELETE /api/messages/:id           - Delete message
```

#### Wishlist Routes

```
GET    /api/wishlist               - Get user's wishlist
POST   /api/wishlist/:productId    - Add product to wishlist
DELETE /api/wishlist/:productId    - Remove product from wishlist
```

#### Notification Routes

```
GET    /api/notifications          - Get user's notifications
PUT    /api/notifications/:id/read - Mark notification as read
PUT    /api/notifications/read-all - Mark all as read
DELETE /api/notifications/:id      - Delete notification
```

#### Category Routes

```
GET    /api/categories             - Get all categories
POST   /api/categories             - Create category (admin only)
PUT    /api/categories/:id         - Update category (admin only)
DELETE /api/categories/:id         - Delete category (admin only)
```

#### Admin Routes

```
GET    /api/admin/dashboard        - Get admin dashboard stats
GET    /api/admin/users            - Get all users
PUT    /api/admin/users/:id/status - Update user status
DELETE /api/admin/users/:id        - Delete user
GET    /api/admin/products         - Get all products
DELETE /api/admin/products/:id     - Delete product
GET    /api/admin/orders           - Get all orders
DELETE /api/admin/reviews/:id      - Delete review
```


## Data Models

### User Model

```typescript
interface User {
  _id: ObjectId;
  name: string;
  email: string;
  password: string; // hashed
  role: 'consumer' | 'farmer' | 'admin';
  phone?: string;
  photo?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  isActive: boolean;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Email must be unique and valid format
- Password minimum 8 characters
- Role must be one of: consumer, farmer, admin
- Phone must be valid format if provided

**Indexes**:
- email (unique)
- role
- isActive

### FarmerProfile Model

```typescript
interface FarmerProfile {
  _id: ObjectId;
  user: ObjectId; // ref: User
  farmName: string;
  farmSize: number; // in acres
  location: {
    address: string;
    city: string;
    state: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  description: string;
  farmingPhilosophy: string;
  farmingPractices: string[]; // ['organic', 'sustainable', 'traditional']
  certifications: Array<{
    name: string;
    issuedBy: string;
    issuedDate: Date;
    expiryDate?: Date;
    documentUrl?: string;
  }>;
  yearsOfExperience: number;
  specialties: string[];
  rating: number; // calculated from reviews
  totalReviews: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  savedByCount: number; // number of consumers who saved this farmer
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- User reference must exist and have role 'farmer'
- Farm size must be positive number
- Rating must be between 0 and 5
- Certifications must have name and issuedBy

**Indexes**:
- user (unique)
- location.city
- farmingPractices
- rating

### Product Model

```typescript
interface Product {
  _id: ObjectId;
  name: string;
  description: string;
  category: ObjectId; // ref: Category
  farmer: ObjectId; // ref: User
  price: number;
  unit: string; // 'kg', 'dozen', 'piece', etc.
  images: string[];
  inStock: boolean;
  quantityAvailable: number;
  farmingPractice: string; // 'organic', 'sustainable', 'traditional'
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    vitamins: string[];
  };
  harvestDate?: Date;
  shelfLife?: number; // in days
  rating: number; // calculated from reviews
  totalReviews: number;
  totalSales: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Name must be unique per farmer
- Price must be positive number
- Quantity must be non-negative
- Rating must be between 0 and 5
- Images array must have at least one image

**Indexes**:
- farmer
- category
- inStock
- rating
- name (text index for search)
- description (text index for search)

### Order Model

```typescript
interface Order {
  _id: ObjectId;
  orderNumber: string; // unique, auto-generated
  consumer: ObjectId; // ref: User
  farmer: ObjectId; // ref: User
  items: Array<{
    product: ObjectId; // ref: Product
    name: string; // snapshot
    price: number; // snapshot
    quantity: number;
    unit: string;
  }>;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentId?: string;
  deliveryAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  deliveryDate?: Date;
  trackingInfo?: {
    status: string;
    location: string;
    timestamp: Date;
  }[];
  notes?: string;
  isSubscriptionOrder: boolean;
  subscriptionId?: ObjectId; // ref: Subscription
  isContractOrder: boolean;
  contractId?: ObjectId; // ref: Contract
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Order number must be unique
- Items array must not be empty
- Total must equal subtotal + deliveryFee + tax
- Status transitions must follow valid flow
- Consumer and farmer must exist

**Indexes**:
- orderNumber (unique)
- consumer
- farmer
- status
- createdAt

### Subscription Model

```typescript
interface Subscription {
  _id: ObjectId;
  consumer: ObjectId; // ref: User
  farmer: ObjectId; // ref: User
  product: ObjectId; // ref: Product
  quantity: number;
  frequency: 'weekly' | 'biweekly' | 'monthly';
  startDate: Date;
  nextDeliveryDate: Date;
  endDate?: Date;
  status: 'active' | 'paused' | 'cancelled' | 'completed';
  deliveryAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  totalDeliveries: number;
  completedDeliveries: number;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Quantity must be positive
- Start date must be in the future or today
- Next delivery date must be after start date
- Consumer, farmer, and product must exist

**Indexes**:
- consumer
- farmer
- product
- status
- nextDeliveryDate

### Contract Model

```typescript
interface Contract {
  _id: ObjectId;
  contractNumber: string; // unique, auto-generated
  initiator: ObjectId; // ref: User
  recipient: ObjectId; // ref: User
  product: ObjectId; // ref: Product
  quantity: number;
  unit: string;
  pricePerUnit: number;
  totalValue: number;
  duration: number; // in months
  startDate: Date;
  endDate: Date;
  deliverySchedule: string; // 'weekly', 'monthly', 'on-demand'
  terms: string;
  status: 'pending' | 'active' | 'completed' | 'cancelled' | 'rejected';
  deliveries: Array<{
    scheduledDate: Date;
    quantity: number;
    status: 'pending' | 'completed';
    orderId?: ObjectId; // ref: Order
  }>;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Contract number must be unique
- Quantity and price must be positive
- Total value must equal quantity * pricePerUnit
- End date must be after start date
- Initiator and recipient must have different roles (one farmer, one consumer)

**Indexes**:
- contractNumber (unique)
- initiator
- recipient
- status
- startDate

### Message Model

```typescript
interface Message {
  _id: ObjectId;
  conversationId: string; // composite of two user IDs
  sender: ObjectId; // ref: User
  recipient: ObjectId; // ref: User
  content: string;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
}
```

**Validation Rules**:
- Content must not be empty
- Sender and recipient must be different
- Sender and recipient must exist

**Indexes**:
- conversationId
- sender
- recipient
- createdAt

### Review Model

```typescript
interface Review {
  _id: ObjectId;
  consumer: ObjectId; // ref: User
  product: ObjectId; // ref: Product
  farmer: ObjectId; // ref: User
  order: ObjectId; // ref: Order
  rating: number; // 1-5
  comment?: string;
  images?: string[];
  isVerified: boolean; // verified purchase
  farmerResponse?: {
    comment: string;
    respondedAt: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Rating must be between 1 and 5
- Consumer must have purchased the product (verified by order)
- One review per consumer per product

**Indexes**:
- product
- farmer
- consumer
- rating
- createdAt

### Wishlist Model

```typescript
interface Wishlist {
  _id: ObjectId;
  consumer: ObjectId; // ref: User
  products: Array<{
    product: ObjectId; // ref: Product
    addedAt: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- One wishlist per consumer
- Products must exist

**Indexes**:
- consumer (unique)

### SavedFarmer Model

```typescript
interface SavedFarmer {
  _id: ObjectId;
  consumer: ObjectId; // ref: User
  farmers: Array<{
    farmer: ObjectId; // ref: User
    savedAt: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- One saved farmers list per consumer
- Farmers must exist and have role 'farmer'

**Indexes**:
- consumer (unique)

### Notification Model

```typescript
interface Notification {
  _id: ObjectId;
  user: ObjectId; // ref: User
  type: 'order' | 'message' | 'subscription' | 'contract' | 'review' | 'product' | 'system';
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  readAt?: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
}
```

**Validation Rules**:
- User must exist
- Type must be valid enum value
- Title and message must not be empty

**Indexes**:
- user
- isRead
- createdAt

### Category Model

```typescript
interface Category {
  _id: ObjectId;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent?: ObjectId; // ref: Category (for subcategories)
  isActive: boolean;
  productCount: number;
  createdAt: Date;
  updatedAt: Date;
}
```

**Validation Rules**:
- Name must be unique
- Slug must be unique and URL-friendly
- Parent must exist if provided

**Indexes**:
- slug (unique)
- parent
- isActive


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Mobile Responsive Layout Adaptation

*For any* page in the system and any mobile viewport size (320px to 768px width), the layout should adapt without horizontal scrolling, interactive elements should be at least 44x44 pixels, and all content should remain readable and accessible.

**Validates: Requirements 1.9, 2.9, 4.10, 5.10, 6.9, 9.8, 16.1-16.8**

### Property 2: Non-Blocking Animations

*For any* page with 3D animations or visual effects, user interactions (clicks, scrolls, form inputs) should remain responsive and not be blocked by animation rendering.

**Validates: Requirements 1.10, 17.3**

### Property 3: Complete Review Display

*For any* product or farmer profile with reviews, all reviews associated with that entity should be displayed in the reviews section.

**Validates: Requirements 2.5, 10.4, 10.7**

### Property 4: Related Products Display

*For any* product detail page, if the farmer has other products, those products should be displayed in the related products section.

**Validates: Requirements 2.7**

### Property 5: Search Result Relevance

*For any* search query, all returned results (products and farmers) should match the query in at least one of: product name, product description, product category, or farmer name.

**Validates: Requirements 6.4, 18.1**

### Property 6: Client-Side Filter Updates

*For any* filter or sort option applied on the product listing page, the product list should update without triggering a full page reload.

**Validates: Requirements 6.5**

### Property 7: Product Card Completeness

*For any* product card displayed in a grid or list, it should contain all required fields: product image, name, price, farmer name, rating, and add to cart option.

**Validates: Requirements 6.6**

### Property 8: Filter Count Accuracy

*For any* set of active filters on the product listing page, the displayed product count should equal the number of products shown in the grid.

**Validates: Requirements 6.7**

### Property 9: Subscription Creation and Next Delivery Calculation

*For any* valid subscription data (product, quantity, frequency, start date), the system should create the subscription and correctly calculate the next delivery date based on the frequency (weekly = +7 days, biweekly = +14 days, monthly = +30 days from start date).

**Validates: Requirements 7.4**

### Property 10: Active Subscription Display

*For any* consumer, accessing their subscriptions page should display all subscriptions where status is 'active' or 'paused'.

**Validates: Requirements 7.5**

### Property 11: Subscription Notification Timing

*For any* active subscription with next delivery date exactly 2 days in the future, a notification should be created for the consumer.

**Validates: Requirements 7.7**

### Property 12: Subscription Order Creation

*For any* subscription with next delivery date equal to today, an order should be automatically created with the subscription's product, quantity, and delivery address, and notifications should be sent to both consumer and farmer.

**Validates: Requirements 7.8**

### Property 13: Contract Notification on Creation

*For any* newly created contract, a notification should be sent to the recipient (the party who did not initiate the contract).

**Validates: Requirements 8.2**

### Property 14: Contract Status Activation

*For any* contract in 'pending' status that receives acceptance from the recipient, the contract status should be updated to 'active'.

**Validates: Requirements 8.4**

### Property 15: Contract Fulfillment Tracking

*For any* active contract, the system should maintain a list of deliveries with their scheduled dates, quantities, and completion status.

**Validates: Requirements 8.5**

### Property 16: Contract Delivery Order Creation

*For any* active contract with a delivery scheduled for today, an order should be automatically created with the contract's product, scheduled quantity, and delivery terms.

**Validates: Requirements 8.6**

### Property 17: User Contract Display

*For any* user (consumer or farmer), accessing their contracts page should display all contracts where they are either the initiator or recipient.

**Validates: Requirements 8.7**

### Property 18: Contract Completion Status

*For any* contract where the end date has passed and all deliveries are marked as 'completed', the contract status should be updated to 'completed'.

**Validates: Requirements 8.8**

### Property 19: Message Delivery and Notification

*For any* message sent from one user to another, the message should be stored in the database with the correct conversationId, and a notification should be created for the recipient.

**Validates: Requirements 9.2**

### Property 20: User Conversation Display

*For any* user, accessing their messages should display all unique conversations (identified by conversationId) where they are either the sender or recipient.

**Validates: Requirements 9.3**

### Property 21: Chronological Message Ordering

*For any* conversation, messages should be displayed in chronological order based on their createdAt timestamp (oldest first or newest first, consistently).

**Validates: Requirements 9.4**

### Property 22: Unread Message Indicator

*For any* message where isRead is false and the current user is the recipient, an unread indicator should be displayed in the conversation list.

**Validates: Requirements 9.5**

### Property 23: Real-Time Message Display

*For any* message sent in an active conversation, the message should appear in the message thread immediately without requiring a page reload.

**Validates: Requirements 9.7**

### Property 24: Review Submission Authorization

*For any* consumer who has an order with status 'delivered' containing a specific product, the system should allow that consumer to submit a review for that product.

**Validates: Requirements 10.1**

### Property 25: Review Rating Requirement

*For any* review submission, if the rating field is missing or invalid (not between 1-5), the submission should be rejected with an appropriate error message.

**Validates: Requirements 10.2**

### Property 26: Review Association

*For any* submitted review, it should be associated with the correct product ID and the farmer ID who owns that product.

**Validates: Requirements 10.3**

### Property 27: Average Rating Calculation

*For any* product or farmer with multiple reviews, the displayed average rating should equal the sum of all review ratings divided by the number of reviews, rounded to one decimal place.

**Validates: Requirements 10.5**

### Property 28: Review Display Completeness

*For any* displayed review, it should show all required fields: rating (1-5 stars), review text (if provided), consumer name, and creation date.

**Validates: Requirements 10.6**

### Property 29: Admin Review Moderation

*For any* review, an administrator should be able to delete or hide it, and after deletion, it should not appear in product or farmer review lists.

**Validates: Requirements 10.8**

### Property 30: Unique Order Number Assignment

*For any* newly created order, it should be assigned a unique order number that does not match any existing order number in the system.

**Validates: Requirements 11.1**

### Property 31: Order Status Change Notification

*For any* order where the status field is updated, a notification should be created for the consumer with the new status information.

**Validates: Requirements 11.2**

### Property 32: Order Detail Display

*For any* order viewed by the consumer or farmer, all order details should be displayed: order number, items, quantities, prices, total, status, delivery address, and payment method.

**Validates: Requirements 11.3, 11.4**

### Property 33: Order History Chronological Ordering

*For any* consumer's order history, orders should be displayed in reverse chronological order based on their createdAt timestamp (newest first).

**Validates: Requirements 11.5**

### Property 34: Order Completion and Review Prompt

*For any* order where status is updated to 'delivered', the status should be changed to 'completed' and a notification should be sent to the consumer prompting them to submit a review.

**Validates: Requirements 11.8**

### Property 35: Wishlist Addition and Count Update

*For any* product added to a consumer's wishlist, the wishlist count should increase by exactly 1, and the product should appear in the wishlist items array.

**Validates: Requirements 12.2**

### Property 36: Wishlist Display

*For any* consumer, accessing their wishlist should display all products in their wishlist items array with current availability and pricing information.

**Validates: Requirements 12.3**

### Property 37: Out-of-Stock Wishlist Indicator

*For any* wishlist item where the product's inStock field is false or quantityAvailable is 0, an out-of-stock indicator should be displayed.

**Validates: Requirements 12.4**

### Property 38: Saved Farmer Addition

*For any* farmer saved by a consumer, the farmer should be added to the consumer's saved farmers array and should appear in the saved farmers list.

**Validates: Requirements 12.7**

### Property 39: Saved Farmers Display

*For any* consumer, accessing their saved farmers page should display all farmers in their saved farmers array.

**Validates: Requirements 12.8**

### Property 40: New Product Notification for Saved Farmers

*For any* farmer who adds a new product, all consumers who have that farmer in their saved farmers list should receive a notification about the new product.

**Validates: Requirements 12.9**

### Property 41: Payment Interface Display

*For any* payment option selected during checkout, the system should display the appropriate payment interface (card form for card payments, UPI interface for UPI, etc.).

**Validates: Requirements 13.2**

### Property 42: Successful Payment Order Confirmation

*For any* payment that completes successfully, the order status should be set to 'confirmed', payment status should be 'completed', and notifications should be sent to both consumer and farmer.

**Validates: Requirements 13.3**

### Property 43: Failed Payment Error Handling

*For any* payment that fails, an error message should be displayed to the consumer, and the payment interface should remain accessible for retry or payment method change.

**Validates: Requirements 13.4**

### Property 44: Payment Transaction Storage

*For any* completed payment, transaction details (payment ID, method, amount, timestamp) should be stored securely in the order record.

**Validates: Requirements 13.5**

### Property 45: Order Payment Method Display

*For any* order in the order history, the payment method used should be displayed in the order details.

**Validates: Requirements 13.6**

### Property 46: Saved Payment Method Selection

*For any* consumer with saved payment methods, those methods should be available for selection during checkout.

**Validates: Requirements 13.7**

### Property 47: Notification Chronological Ordering

*For any* user's notifications, they should be displayed in reverse chronological order based on their createdAt timestamp (newest first).

**Validates: Requirements 14.6**

### Property 48: Notification Read Status Update

*For any* notification that is viewed or clicked by the user, its isRead field should be updated to true and readAt should be set to the current timestamp.

**Validates: Requirements 14.7**

### Property 49: Notification Content Completeness

*For any* displayed notification, it should contain all required fields: title, message, timestamp, and link (if applicable).

**Validates: Requirements 14.8**

### Property 50: Unread Notification Count

*For any* user, the displayed notification count should equal the number of notifications where isRead is false.

**Validates: Requirements 14.9**

### Property 51: Responsive Image Scaling

*For any* image displayed on a mobile viewport, the image should scale to fit the viewport width without causing horizontal scrolling or distortion.

**Validates: Requirements 15.8**

### Property 52: Page Load Performance

*For any* page load on a standard broadband connection (5 Mbps+), the initial content should be visible and interactive within 3 seconds.

**Validates: Requirements 17.1**

### Property 53: Animation Frame Rate

*For any* 3D animation effect, the frame rate should be maintained at a minimum of 30 frames per second during animation playback.

**Validates: Requirements 17.2**

### Property 54: Lazy Loading Below-Fold Images

*For any* image positioned below the initial viewport (below the fold), the image should not be loaded until the user scrolls near it (within 200px).

**Validates: Requirements 17.4**

### Property 55: Loading Indicator Display

*For any* API request that takes longer than 200ms, a loading indicator should be displayed to provide feedback to the user.

**Validates: Requirements 17.7**

### Property 56: Large List Pagination

*For any* list with more than 50 items, pagination or infinite scroll should be implemented to avoid rendering all items at once.

**Validates: Requirements 17.8**

### Property 57: Multi-Field Search

*For any* search query, the search should check for matches in product names, product descriptions, product categories, and farmer names.

**Validates: Requirements 18.1**

### Property 58: Dual Entity Search Results

*For any* search query, the results should include both matching products and matching farmers (if any exist).

**Validates: Requirements 18.2**

### Property 59: Search Result Highlighting

*For any* search result displayed, the matching search terms should be highlighted in the result text.

**Validates: Requirements 18.3**

### Property 60: Autocomplete Suggestions

*For any* text entered in the search field (minimum 2 characters), autocomplete suggestions should be provided based on popular searches and available products.

**Validates: Requirements 18.5**

### Property 61: Search Performance

*For any* search query, results should be returned and displayed within 2 seconds.

**Validates: Requirements 18.7**

### Property 62: Mobile Search Interface

*For any* search interaction on a mobile device, the search interface should expand to full-screen mode with easy dismissal.

**Validates: Requirements 18.8**

### Property 63: Admin User Display with Filtering

*For any* administrator accessing the user management section, all users should be displayed with the ability to filter by role (consumer, farmer, admin).

**Validates: Requirements 19.2**

### Property 64: Password Encryption on Registration

*For any* new user registration, the password should be hashed using bcrypt or similar algorithm before being stored in the database, and the plain text password should never be stored.

**Validates: Requirements 20.1**

### Property 65: Secure Authentication and Token Issuance

*For any* login attempt with valid credentials, the system should verify the password hash, and if correct, issue a JWT token with appropriate expiration time.

**Validates: Requirements 20.2**

### Property 66: HTTPS for Payment Data

*For any* payment information transmitted between client and server, the connection should use HTTPS protocol (verified by checking the request protocol).

**Validates: Requirements 20.3**

### Property 67: Authentication Requirement for Protected Resources

*For any* request to a protected API endpoint (dashboard, orders, messages, profile), the request should include a valid authentication token, and requests without valid tokens should be rejected with 401 status.

**Validates: Requirements 20.5**

### Property 68: Authorization Verification for Sensitive Endpoints

*For any* request to a sensitive endpoint (admin routes, farmer-only routes), the system should verify that the authenticated user has the appropriate role, and requests from unauthorized roles should be rejected with 403 status.

**Validates: Requirements 20.6**

### Property 69: Data Deletion on Account Removal

*For any* user account deletion request, all personal data associated with that user should be removed or anonymized in the database within 30 days.

**Validates: Requirements 20.7**

### Property 70: Access Control Implementation

*For any* database query or data access operation, appropriate access controls should be enforced to ensure users can only access their own data or data they are authorized to view.

**Validates: Requirements 20.8**


## Error Handling

### Frontend Error Handling

**API Error Handling**:
- All API calls wrapped in try-catch blocks
- Network errors display user-friendly messages
- 401 errors trigger automatic logout and redirect to login
- 403 errors display "Access Denied" message
- 404 errors display "Not Found" message
- 500 errors display "Server Error" message with retry option
- Validation errors (400) display specific field errors

**Form Validation**:
- Client-side validation before submission
- Real-time validation feedback on blur
- Clear error messages next to fields
- Prevent submission until all errors resolved
- Server-side validation as backup

**Loading States**:
- Skeleton loaders for initial page loads
- Spinners for button actions
- Progress bars for file uploads
- Disable buttons during processing to prevent double-submission

**Error Boundaries**:
- React Error Boundaries wrap major sections
- Graceful fallback UI when component crashes
- Error logging to monitoring service
- Option to reload or return to safe page

### Backend Error Handling

**Validation Errors**:
- Mongoose schema validation for data integrity
- Custom validators for business rules
- Return 400 status with detailed error messages
- Include field names in error responses

**Authentication Errors**:
- Invalid credentials return 401 with generic message (security)
- Missing token returns 401 with "Authentication required"
- Expired token returns 401 with "Session expired"
- Invalid token returns 401 with "Invalid token"

**Authorization Errors**:
- Insufficient permissions return 403 with "Access denied"
- Role-based checks before sensitive operations
- Resource ownership verification

**Not Found Errors**:
- Non-existent resources return 404 with "Resource not found"
- Include resource type in message (e.g., "Product not found")

**Conflict Errors**:
- Duplicate entries return 409 with "Resource already exists"
- Concurrent modification conflicts handled with optimistic locking

**Server Errors**:
- Unexpected errors return 500 with generic message
- Detailed error logged server-side
- Stack traces only in development mode
- Error monitoring and alerting

**Database Errors**:
- Connection errors trigger retry logic
- Transaction rollback on failure
- Graceful degradation when possible

**Rate Limiting**:
- Excessive requests return 429 with "Too many requests"
- Include retry-after header

### Error Logging and Monitoring

**Frontend Logging**:
- Console errors in development
- Error tracking service (Sentry) in production
- User context included in error reports
- Network errors logged with request details

**Backend Logging**:
- Structured logging with Winston or similar
- Log levels: error, warn, info, debug
- Request ID for tracing
- Error stack traces
- User ID and action context
- Performance metrics

**Monitoring**:
- Real-time error alerts for critical issues
- Error rate dashboards
- Performance monitoring
- Uptime monitoring

## Testing Strategy

### Dual Testing Approach

The testing strategy employs both unit testing and property-based testing as complementary approaches:

**Unit Tests**: Verify specific examples, edge cases, and error conditions
**Property Tests**: Verify universal properties across all inputs

Together, these provide comprehensive coverage where unit tests catch concrete bugs and property tests verify general correctness.

### Property-Based Testing

**Library Selection**: 
- **Frontend**: fast-check (TypeScript/JavaScript property-based testing library)
- **Backend**: fast-check (Node.js compatible)

**Configuration**:
- Minimum 100 iterations per property test (due to randomization)
- Each property test must reference its design document property
- Tag format: `// Feature: enhanced-ecommerce-platform, Property {number}: {property_text}`

**Property Test Implementation**:
- Each correctness property from the design document should be implemented as a single property-based test
- Tests should generate random valid inputs
- Tests should verify the property holds for all generated inputs
- Tests should shrink failing inputs to minimal counterexamples

**Example Property Test Structure**:
```typescript
// Feature: enhanced-ecommerce-platform, Property 9: Subscription Creation and Next Delivery Calculation
test('subscription next delivery date calculation', () => {
  fc.assert(
    fc.property(
      fc.record({
        frequency: fc.constantFrom('weekly', 'biweekly', 'monthly'),
        startDate: fc.date({ min: new Date() })
      }),
      (subscription) => {
        const nextDelivery = calculateNextDelivery(subscription.startDate, subscription.frequency);
        const expectedDays = subscription.frequency === 'weekly' ? 7 : 
                            subscription.frequency === 'biweekly' ? 14 : 30;
        const daysDiff = Math.floor((nextDelivery - subscription.startDate) / (1000 * 60 * 60 * 24));
        return daysDiff === expectedDays;
      }
    ),
    { numRuns: 100 }
  );
});
```

### Unit Testing

**Frontend Unit Tests**:
- **Framework**: Vitest + React Testing Library
- **Coverage**: Components, hooks, utilities, Redux slices
- **Focus Areas**:
  - Component rendering with various props
  - User interactions (clicks, form submissions)
  - Conditional rendering logic
  - Redux state updates
  - API integration (mocked)
  - Error handling
  - Edge cases (empty states, loading states, error states)

**Backend Unit Tests**:
- **Framework**: Jest or Vitest
- **Coverage**: Controllers, models, middleware, utilities
- **Focus Areas**:
  - API endpoint responses
  - Request validation
  - Authentication and authorization
  - Database operations (with test database)
  - Business logic
  - Error handling
  - Edge cases (invalid inputs, missing data)

**Unit Test Balance**:
- Avoid writing too many unit tests for scenarios covered by property tests
- Focus unit tests on:
  - Specific examples that demonstrate correct behavior
  - Integration points between components
  - Edge cases and error conditions
  - UI-specific behavior not covered by properties

### Integration Testing

**API Integration Tests**:
- Test complete request-response cycles
- Use test database with seed data
- Test authentication flow
- Test authorization rules
- Test data persistence
- Test error responses

**Frontend Integration Tests**:
- Test user flows (registration, login, product purchase)
- Test navigation between pages
- Test form submission and validation
- Test real-time features (messaging)

### End-to-End Testing

**Framework**: Playwright or Cypress

**Critical User Flows**:
1. User registration and login
2. Product browsing and search
3. Add to cart and checkout
4. Order placement and tracking
5. Subscription creation and management
6. Contract creation and acceptance
7. Messaging between users
8. Review submission
9. Wishlist and saved farmers
10. Admin user management

**E2E Test Strategy**:
- Run on staging environment
- Use test data that mimics production
- Test across browsers (Chrome, Firefox, Safari)
- Test on mobile viewports
- Test critical paths before deployment

### Performance Testing

**Load Testing**:
- Simulate concurrent users
- Test API response times under load
- Test database query performance
- Identify bottlenecks

**Frontend Performance**:
- Lighthouse audits for each page
- Core Web Vitals monitoring
- Bundle size analysis
- Image optimization verification

### Accessibility Testing

**Tools**: axe-core, WAVE

**Requirements**:
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios
- Focus indicators
- ARIA labels

### Security Testing

**Automated Scans**:
- Dependency vulnerability scanning (npm audit)
- OWASP ZAP for API security
- SQL injection testing
- XSS testing
- CSRF protection verification

**Manual Testing**:
- Authentication bypass attempts
- Authorization escalation attempts
- Input validation testing
- Session management testing

### Test Data Management

**Seed Data**:
- Consistent test data for development
- Separate seed data for testing
- Realistic data that covers edge cases

**Test Database**:
- Separate database for testing
- Reset between test runs
- Isolated from development and production

### Continuous Integration

**CI Pipeline**:
1. Lint code (ESLint, Prettier)
2. Type check (TypeScript)
3. Run unit tests
4. Run property tests
5. Run integration tests
6. Build application
7. Run E2E tests (on staging)
8. Generate coverage report
9. Deploy if all tests pass

**Coverage Goals**:
- Unit test coverage: 80%+
- Property test coverage: All correctness properties
- Integration test coverage: All API endpoints
- E2E test coverage: All critical user flows

### Testing Best Practices

1. **Write tests first** for new features (TDD)
2. **Keep tests isolated** - no dependencies between tests
3. **Use descriptive test names** - explain what is being tested
4. **Test behavior, not implementation** - focus on outcomes
5. **Mock external dependencies** - APIs, databases, third-party services
6. **Keep tests fast** - unit tests should run in milliseconds
7. **Maintain test data** - keep seed data up to date
8. **Review test failures** - don't ignore flaky tests
9. **Refactor tests** - keep test code clean and maintainable
10. **Document complex tests** - explain non-obvious test logic

