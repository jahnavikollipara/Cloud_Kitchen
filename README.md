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
- **Routing:** React 

## OUTPUT:
Main page:
<img width="1353" height="625" alt="image" src="https://github.com/user-attachments/assets/3ac25ae1-9d5e-40eb-b817-9b35258a3ce2" />
Live Demo:

1.HOME-CHEF Page:
https://drive.google.com/file/d/1LoABm3Er5W2Asr4mVA84p7uslkRchu0m/view?usp=sharing

After Adding the dish(Menu) it will store in firebase(which store the data like database)
<img width="1026" height="520" alt="image" src="https://github.com/user-attachments/assets/fd4c8658-beb9-42ef-9227-db6dcbb17cee" />

2.Order page:
https://drive.google.com/file/d/1la6O4jKi7zWNJsACev0F-6Ww1rv5EIqL/view?usp=sharing

3.Delivary Page:
https://drive.google.com/file/d/1LFU3j2_gia2obP4Gg22ZHpn-xdiNjzVo/view?usp=sharing





---

## 📂 Project Structure
