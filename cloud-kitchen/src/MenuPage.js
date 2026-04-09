import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";
import "./App.css";

function MenuPage() {
  const { chefName } = useParams();
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);

  // ✅ LOAD CART FROM LOCALSTORAGE
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [qty, setQty] = useState(1);

  // 🔥 FETCH DATA (FIXED ONLY THIS PART)
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        console.log("URL chefName:", chefName);

        let snapshot;

        // ✅ If email → direct fetch
        if (chefName.includes("@")) {
          snapshot = await getDocs(
            collection(db, "chefs", chefName, "menu")
          );
        } else {
          // ✅ If name → find email first
          const chefsSnapshot = await getDocs(collection(db, "chefs"));

          let foundEmail = null;

          chefsSnapshot.forEach((doc) => {
            const data = doc.data();

            if (
              (data.chefName || "").toLowerCase().trim() ===
              chefName.toLowerCase().trim()
            ) {
              foundEmail = doc.id; // email is doc id
            }
          });

          if (foundEmail) {
            snapshot = await getDocs(
              collection(db, "chefs", foundEmail, "menu")
            );
          } else {
            console.warn("Chef not found:", chefName);
            setFoods([]);
            setFilteredFoods([]);
            return;
          }
        }

        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("Firebase menu:", list);

        setFoods(list);
        setFilteredFoods(list);

      } catch (error) {
        console.error("Error fetching foods:", error);
      }
    };

    fetchFoods();
  }, [chefName]);

  // FILTER
  const handleFilter = (type) => {
    if (type === "ALL") {
      setFilteredFoods(foods);
      return;
    }

    const result = foods.filter((item) => {
      const foodType = (item.type || "").toLowerCase();
      const name = (item.name || "").toLowerCase();

      if (type === "veg") {
        return foodType.includes("veg") || name.includes("paneer");
      }

      if (type === "nonveg") {
        return (
          name.includes("chicken") ||
          name.includes("mutton") ||
          name.includes("fish") ||
          name.includes("egg")
        );
      }

      return true;
    });

    setFilteredFoods(result);
  };

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <input className="search" placeholder="Search food..." />

        <button className="cartBtn" onClick={() => navigate("/cart")}>
          🛒 {cart.reduce((total, item) => total + item.qty, 0)}
        </button>

        <button onClick={() => navigate("/orders")}>
          📦 My Orders
        </button>

        <div className="profile">👤</div>
      </div>

      <h2>{chefName} Kitchen 🍳</h2>

      {/* FILTER */}
      <div className="filters">
        <button onClick={() => handleFilter("ALL")}>All</button>
        <button onClick={() => handleFilter("veg")}>🟢 Veg</button>
        <button onClick={() => handleFilter("nonveg")}>🔴 Non-Veg</button>
      </div>

      {/* GRID */}
      <div className="grid">
        {filteredFoods.length === 0 ? (
          <p style={{ textAlign: "center" }}>❌ No items found</p>
        ) : (
          filteredFoods.map((food) => (
            <div
              key={food.id}
              className="card"
              onClick={() => {
                setSelectedItem(food);
                setSelectedVariant(food.variants?.[0]);
                setQty(1);
              }}
            >
              <img src={food.image} alt="" />
              <h4>{food.name}</h4>
              <p>₹{Number(food.variants?.[0]?.price || 0)}</p>
            </div>
          ))
        )}
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div className="overlay">
          <div className="modal">

            <h3>{selectedItem.name}</h3>

            {selectedItem.variants?.map((v, i) => (
              <label key={i}>
                <input
                  type="radio"
                  checked={selectedVariant?.name === v.name}
                  onChange={() => setSelectedVariant(v)}
                />
                {v.name} - ₹{v.price}
              </label>
            ))}

            <h4>₹{selectedVariant?.price || 0}</h4>

            <div>
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>

            <button
              className="addBtn"
              onClick={() => {
                const itemToAdd = {
                  ...selectedItem,
                  selectedVariant,
                };

                setCart((prevCart) => {
                  let updatedCart;

                  const existing = prevCart.find(
                    (c) => c.id === itemToAdd.id
                  );

                  if (existing) {
                    updatedCart = prevCart.map((c) =>
                      c.id === itemToAdd.id
                        ? { ...c, qty: c.qty + qty }
                        : c
                    );
                  } else {
                    updatedCart = [...prevCart, { ...itemToAdd, qty }];
                  }

                  localStorage.setItem(
                    "cart",
                    JSON.stringify(updatedCart)
                  );

                  return updatedCart;
                });

                setSelectedItem(null);
                setQty(1);
              }}
            >
              Add ₹{qty * Number(selectedVariant?.price || 0)}
            </button>

            <button onClick={() => setSelectedItem(null)}>Close</button>

          </div>
        </div>
      )}
    </div>
  );
}

export default MenuPage;