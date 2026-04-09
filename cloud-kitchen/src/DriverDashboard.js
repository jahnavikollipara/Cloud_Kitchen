import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  onSnapshot,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

function DriverDashboard() {
  const [orders, setOrders] = useState([]);

  const driverId = "driver1";

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "userOrders"),
      async (snapshot) => {
        let allOrders = [];

        for (let userDoc of snapshot.docs) {
          const phone = userDoc.id;
          const data = userDoc.data();

          const userSnap = await getDoc(doc(db, "users", phone));

          let userName = "";
          let userAddress = "";

          if (userSnap.exists()) {
            const user = userSnap.data();
            userName = user.name;
            userAddress = user.address;
          }

          const findOrders = (obj) => {
            if (!obj) return;

            if (obj.foodName) {
              allOrders.push({
                phone,
                customerName: userName,
                customerLocation: userAddress,
                chefName: obj.chefName,
                foodName: obj.foodName,
                price: obj.price,
                qty: obj.qty,
                status: obj.status,
                acceptedBy: obj.acceptedBy || null,
                time: obj.time,
              });
            } else if (typeof obj === "object") {
              Object.values(obj).forEach(findOrders);
            }
          };

          findOrders(data);
        }

        setOrders(allOrders);
      }
    );

    return () => unsubscribe();
  }, []);

  // ✅ ACCEPT
  const acceptOrder = async (order) => {
    const ref = doc(db, "userOrders", order.phone);
    const snap = await getDoc(ref);
    const data = snap.data();

    const updateRecursive = (obj) => {
      if (!obj) return obj;

      if (obj.foodName && obj.time === order.time) {
        return {
          ...obj,
          status: "Accepted",
          acceptedBy: driverId,
        };
      }

      if (typeof obj === "object") {
        const newObj = {};
        Object.keys(obj).forEach((k) => {
          newObj[k] = updateRecursive(obj[k]);
        });
        return newObj;
      }

      return obj;
    };

    await updateDoc(ref, updateRecursive(data));
  };

  // ❌ REJECT
  const rejectOrder = async (order) => {
    const ref = doc(db, "userOrders", order.phone);
    const snap = await getDoc(ref);
    const data = snap.data();

    const updateRecursive = (obj) => {
      if (!obj) return obj;

      if (obj.foodName && obj.time === order.time) {
        return {
          ...obj,
          status: "Rejected",
        };
      }

      if (typeof obj === "object") {
        const newObj = {};
        Object.keys(obj).forEach((k) => {
          newObj[k] = updateRecursive(obj[k]);
        });
        return newObj;
      }

      return obj;
    };

    await updateDoc(ref, updateRecursive(data));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Orders</h2>

      {orders.length === 0 ? (
        <p>No orders available</p>
      ) : (
        orders
          // 🔥 ONLY SHOW PREPARING ORDERS
          .filter(
            (order) =>
              order.status?.toLowerCase() === "preparing" &&
              (!order.acceptedBy || order.acceptedBy === driverId)
          )
          .map((order, i) => {
            return (
              <div
                key={i}
                style={{
                  border: "1px solid gray",
                  padding: "10px",
                  marginBottom: "10px",
                }}
              >
                <p><b>Customer Name:</b> {order.customerName}</p>
                <p><b>Customer Location:</b> {order.customerLocation}</p>

                <p><b>Phone:</b> {order.phone}</p>
                <p><b>Chef:</b> {order.chefName}</p>
                <p><b>Food:</b> {order.foodName}</p>
                <p><b>Price:</b> ₹{order.price}</p>
                <p><b>Qty:</b> {order.qty}</p>
                <p><b>Status:</b> {order.status}</p>

                {/* ✅ Buttons ONLY for preparing */}
                <button onClick={() => acceptOrder(order)}>
                  Accept
                </button>

                <button onClick={() => rejectOrder(order)}>
                  Reject
                </button>
              </div>
            );
          })
      )}
    </div>
  );
}

export default DriverDashboard;