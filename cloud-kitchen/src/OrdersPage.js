import React, { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      let userId = auth.currentUser?.phoneNumber;

      if (!userId) return;

      userId = userId.replace("+91", "");

      const docRef = doc(db, "userOrders", userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setOrders(docSnap.data().orders || []);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet 😅</p>
      ) : (
        orders
          .slice()
          .reverse()
          .map((order, index) => (
            <div key={index} style={cardStyle}>

              <h3>{order.foodName}</h3>

              <p><b>Chef:</b> {order.chefName}</p>
              <p><b>Variant:</b> {order.variant}</p>
              <p><b>Qty:</b> {order.qty}</p>
              <p><b>Price:</b> ₹{order.price}</p>

              {/* ✅ STATUS FROM FIREBASE */}
              <p>
                <b>Status:</b>{" "}
                <span
                  style={{
                    color:
                      order.status === "Preparing"
                        ? "orange"
                        : order.status === "Out for Delivery"
                        ? "blue"
                        : order.status === "Delivered"
                        ? "green"
                        : "black",
                    fontWeight: "bold"
                  }}
                >
                  {order.status}
                </span>
              </p>

              <p style={timeStyle}>
                {new Date(order.time).toLocaleString()}
              </p>

            </div>
          ))
      )}
    </div>
  );
}

export default OrdersPage;

// 🎨 Styles
const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "12px",
  background: "#fff",
};

const timeStyle = {
  fontSize: "12px",
  color: "gray",
  marginTop: "5px",
};