import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Register from "./Register";
import CustomerLogin from "./CustomerLogin"; 
import LocationPage from "./LocationPage";
import FoodList from "./FoodList";
import MenuPage from "./MenuPage";
import ItemModal from "./ItemModal";
import TrackOrder from "./TrackOrder";
import CartPage from "./CartPage";
import OrdersPage from "./OrdersPage";
import AdminPage from "./AdminPage";
import DriverRegister from "./DriverRegister";
import DriverSuccess from "./DriverSuccess";
import DriverDashboard from "./DriverDashboard";
import "./App.css";
import logo from "./logo.jpg";   // ✅ import image

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <img className="logo" src={logo} alt="logo" />

        <div>
          <h1>Cloud Kitchen</h1>
          <p>Homemade Food • Healthy • Fresh 🌿</p>
        </div>
      </div>

      {/* BUTTONS */}
      <button className="btn" onClick={() => navigate("/register")}>
         Register as Home Chef
      </button>

      <button className="btn" onClick={() => navigate("/customer")}>
           Order Food
      </button>

      <button className="btn" onClick={() => navigate("/driver-register")}>
         Delivery Partner
      </button>

      <div className="footer">
        Taste like Mom’s cooking 🍛
      </div>

    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/customer" element={<CustomerLogin />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/foods" element={<FoodList />} />
        <Route path="/menu/:chefName" element={<MenuPage />} />
        <Route path="/item" element={<ItemModal />} />
        <Route path="/track" element={<TrackOrder />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/Admin" element={<AdminPage />} />
        <Route path="/driver-register" element={<DriverRegister />} />
        <Route path="/driver-success" element={<DriverSuccess />} />
        <Route path="/driver-dashboard" element={<DriverDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;