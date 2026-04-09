import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  // ✅ FETCH ORDERS
  useEffect(() => {
    const fetchOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"));

      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(list);
    };

    fetchOrders();
  }, []);

  // ✅ SUBMIT REVIEW
  const submitReview = async () => {
    if (!rating || !reviewText) {
      alert("Please add rating and review");
      return;
    }

    try {
      await addDoc(collection(db, "reviews"), {
        foodName: selectedOrder.foodName,
        chefName: selectedOrder.chefName,
        rating: rating,
        comment: reviewText,
        time: new Date(),
      });

      alert("⭐ Review submitted successfully!");

      setSelectedOrder(null);
      setRating(0);
      setReviewText("");
    } catch (error) {
      alert("Error submitting review");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={cardStyle}>
            <h3>{order.foodName}</h3>
            <p><b>Chef:</b> {order.chefName}</p>
            <p><b>Status:</b> {order.status}</p>

            {/* ✅ SHOW REVIEW BUTTON ONLY IF DELIVERED */}
            {order.status === "delivered" && (
              <button
                style={reviewBtn}
                onClick={() => setSelectedOrder(order)}
              >
                Give Review ⭐
              </button>
            )}
          </div>
        ))
      )}

      {/* 🔥 REVIEW MODAL */}
      {selectedOrder && (
        <div style={modalStyle}>
          <div style={modalContent}>
            <h3>Review {selectedOrder.foodName}</h3>

            {/* Rating */}
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value="">Select Rating</option>
              <option value="1">1 ⭐</option>
              <option value="2">2 ⭐</option>
              <option value="3">3 ⭐</option>
              <option value="4">4 ⭐</option>
              <option value="5">5 ⭐</option>
            </select>

            <br /><br />

            {/* Comment */}
            <input
              type="text"
              placeholder="Write your review..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />

            <br /><br />

            <button onClick={submitReview}>Submit Review</button>
            <button onClick={() => setSelectedOrder(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

// 🎨 Styles
const cardStyle = {
  border: "1px solid #ddd",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "10px",
  background: "#f9f9f9",
};

const reviewBtn = {
  background: "orange",
  border: "none",
  padding: "8px",
  borderRadius: "5px",
  cursor: "pointer",
};

const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalContent = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "300px",
};

export default MyOrders;