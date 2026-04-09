import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

function CartPage() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [orderPlaced, setOrderPlaced] = useState(false);

  // 💰 Total
  const total = cart.reduce(
    (sum, item) => sum + item.qty * (item.selectedVariant?.price || 0),
    0
  );

  // 🚀 PLACE ORDER
  const handlePlaceOrder = async () => {
    try {
      let userId = auth.currentUser?.phoneNumber;

      if (!userId) {
        alert("Please login first ❗");
        return;
      }

      userId = userId.replace("+91", "");

      if (cart.length === 0) {
        alert("Cart is empty ❗");
        return;
      }

      const docRef = doc(db, "userOrders", userId);

      // 🔥 GET EXISTING ORDERS
      const docSnap = await getDoc(docRef);

      let oldOrders = [];

      if (docSnap.exists()) {
        const data = docSnap.data().orders;

        // ✅ FIX: handle array / object safely
        if (Array.isArray(data)) {
          oldOrders = data;
        } else if (typeof data === "object" && data !== null) {
          oldOrders = Object.values(data);
        } else {
          oldOrders = [];
        }
      }

      // ✅ NEW ORDERS
      const newOrders = cart.map((item) => ({
        chefName: item.chefName || "HomeChef",
        foodName: item.name,
        variant: item.selectedVariant?.name,
        price: item.selectedVariant?.price,
        qty: item.qty,
        status: "Preparing",
        time: new Date().toISOString(),
        paymentMethod: "COD",
      }));

      const updatedOrders = [...oldOrders, ...newOrders];

      // 🔥 SAVE (WITH MERGE FIX)
      await setDoc(
        docRef,
        { orders: updatedOrders },
        { merge: true }
      );

      setOrderPlaced(true);

      // 🚀 Redirect after 10 sec
      setTimeout(() => {
        localStorage.removeItem("cart");
        navigate("/track");
      }, 10000);

    } catch (error) {
      console.error("REAL ERROR 👉", error);
      alert(error.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Cart</h2>

      {orderPlaced ? (
        <div style={successBox}>
          <h2>🎉 Order Placed Successfully!</h2>

          <p>
            Your order from <b>{cart[0]?.chefName || "HomeChef"}</b> is confirmed ✅
          </p>

          <h4>Items:</h4>
          {cart.map((item) => (
            <p key={item.id}>
              {item.name} ({item.selectedVariant?.name}) x {item.qty}
            </p>
          ))}

          <h3>Total Paid: ₹{total}</h3>

          <p>🍳 Preparing your food...</p>
          <p>🚴 Redirecting to live tracking in 10 seconds...</p>

          {/* 🔥 Optional instant button */}
          <button onClick={() => navigate("/track")}>
            Track Now 🚴
          </button>
        </div>
      ) : (
        <>
          {cart.length === 0 ? (
            <p>Cart is empty 😅</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={cardStyle}>
                  <h4>{item.name}</h4>
                  <p>{item.selectedVariant?.name}</p>
                  <p>Qty: {item.qty}</p>
                  <p>₹{item.qty * (item.selectedVariant?.price || 0)}</p>

                  <button
                    style={removeBtn}
                    onClick={() => {
                      const updatedCart = cart.filter(
                        (i) => i.id !== item.id
                      );
                      setCart(updatedCart);
                      localStorage.setItem(
                        "cart",
                        JSON.stringify(updatedCart)
                      );
                    }}
                  >
                    Remove ❌
                  </button>
                </div>
              ))}

              <h3>Total: ₹{total}</h3>

              <button style={placeBtn} onClick={handlePlaceOrder}>
                Place Order 🚀
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default CartPage;

// 🎨 Styles
const cardStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "10px",
  background: "#fff",
};

const placeBtn = {
  background: "green",
  color: "white",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const removeBtn = {
  background: "red",
  color: "white",
  padding: "5px 10px",
  border: "none",
  borderRadius: "5px",
  marginTop: "10px",
  cursor: "pointer",
};

const successBox = {
  background: "#e6ffe6",
  padding: "20px",
  borderRadius: "10px",
  textAlign: "center",
};