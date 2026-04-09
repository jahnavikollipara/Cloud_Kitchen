import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

function AdminPage() {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    const fetchAllOrders = async () => {
      const snapshot = await getDocs(collection(db, "userOrders"));

      let data = [];

      snapshot.forEach((docSnap) => {
        const userId = docSnap.id;
        const orders = docSnap.data().orders || [];

        orders.forEach((order, index) => {
          data.push({
            ...order,
            userId,
            index,
          });
        });
      });

      setAllOrders(data);
    };

    fetchAllOrders();
  }, []);

  // 🔥 UPDATE STATUS
  const updateStatus = async (userId, index, newStatus) => {
    const docRef = doc(db, "userOrders", userId);

    const snapshot = await getDocs(collection(db, "userOrders"));
    
    let userOrders = [];

    snapshot.forEach((d) => {
      if (d.id === userId) {
        userOrders = d.data().orders || [];
      }
    });

    userOrders[index].status = newStatus;

    await updateDoc(docRef, { orders: userOrders });

    // refresh UI
    window.location.reload();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>👨‍🍳 Admin Panel</h2>

      {allOrders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        allOrders.map((order, i) => (
          <div key={i} style={cardStyle}>
            <h3>{order.foodName}</h3>

            <p><b>User:</b> {order.userId}</p>
            <p><b>Chef:</b> {order.chefName}</p>
            <p><b>Qty:</b> {order.qty}</p>

            <p>
              <b>Status:</b>{" "}
              <span style={{ fontWeight: "bold" }}>
                {order.status}
              </span>
            </p>

            {/* 🔥 STATUS BUTTONS */}
            <div style={{ marginTop: "10px" }}>
              <button onClick={() => updateStatus(order.userId, order.index, "Preparing")}>
                Preparing
              </button>

              <button onClick={() => updateStatus(order.userId, order.index, "Out for Delivery")}>
                Out for Delivery
              </button>

              <button onClick={() => updateStatus(order.userId, order.index, "Delivered")}>
                Delivered
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminPage;

// 🎨 Style
const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "10px",
  background: "#fff",
};