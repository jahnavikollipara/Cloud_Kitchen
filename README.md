# Cloud_Kitchen
This is a React + Firebase-based Home Food Ordering Application where users can browse homemade dishes from different chefs, view their menus, and place orders easily.  The app connects customers with home-based chefs, allowing them to explore menus, select items, and order food directly.

## 🚀 Features

### 👤 1. Authentication System
- Role-based login:
  - Customer
  - Home Chef
  - Delivery Driver
- OTP / Email login
- User details stored in Firebase

---

### 👩‍🍳 2. Home Chef Dashboard
- Add food items with:
  - Name, Image, Price
  - Veg / Non-Veg
  - Description
  - Availability toggle (In Stock / Out of Stock)
- Edit / Delete food items
- View incoming orders
- Update order status:
  - Accepted
  - Preparing
  - Out for Delivery

---

### 🧑‍🍽️ 3. Customer Features
- Browse home chefs
- View menu with:
  - Food images
  - Price
  - Veg / Non-Veg filter
  - Search functionality
- Add items to cart (+ / - quantity)
- Apply coupons (e.g., SAVE50)
- Place order
- View past & current orders
- Track order status

---

### 🛒 4. Cart System
- Add/remove items
- Quantity management
- Price calculation:
  - Subtotal
  - Delivery charges
  - GST
- Coupon discount support

---

### 🚴 5. Delivery Driver Dashboard
- Register with:
  - Name, Phone
  - License ID
  - Aadhar proof
  - Bike number
- View nearby orders
- Accept / Reject orders
- Update delivery status

---

### 📡 6. Live Order Tracking (Simulated)
- Order status flow:
  - Placed → Preparing → Out for Delivery → Delivered
- Simulated delivery movement
- ETA countdown

---

### 🔔 7. Notifications
- Order accepted/rejected
- Preparing started
- Out for delivery
- Delivered

---

### 🤖 8. AI Assistant
- Floating ❤️ icon
- Helps users:
  - Choose food
  - Get suggestions
  - Understand menu items

---

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Backend:** Firebase (Firestore, Authentication, Storage)
- **Styling:** CSS (Responsive Design)
- **State Management:** React Hooks
- **Routing:** React Router

---

## 📂 Project Structure
