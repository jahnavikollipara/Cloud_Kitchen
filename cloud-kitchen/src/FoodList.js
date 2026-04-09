import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  doc,
  setDoc,
  query,
  where
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function FoodList() {
  const [foods, setFoods] = useState([]);
  const [chefs, setChefs] = useState([]);
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  const [user, setUser] = useState({
    name: "",
    phone: "",
    address: "",
    dob: ""
  });

  const navigate = useNavigate();

  // 🔥 LOAD DATA (FIXED FULLY)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // ✅ OLD foods
        const snap = await getDocs(collection(db, "foods"));
        const foodData = snap.docs.map(doc => doc.data());

        // 🔥 NEW chefs → menu
        const chefSnap = await getDocs(collection(db, "chefs"));

        let chefFoods = [];

        for (const chefDoc of chefSnap.docs) {
          const chefId = chefDoc.id;

          const menuSnap = await getDocs(
            collection(db, "chefs", chefId, "menu")
          );

          const items = menuSnap.docs.map(doc => ({
            ...doc.data(),
            chefName: chefDoc.data().name || chefId
          }));

          chefFoods = [...chefFoods, ...items];
        }

        // 🔥 MERGE BOTH
        const allFoods = [...foodData, ...chefFoods];

        console.log("FINAL FOODS:", allFoods);

        setFoods(allFoods);

        // 🔥 KEEP YOUR CHEF LOGIC
        const chefMap = {};
        allFoods.forEach((food) => {
          if (!chefMap[food.chefName]) {
            chefMap[food.chefName] = {
              chefName: food.chefName,
              image: food.image,
              id: food.chefName
            };
          }
        });

        setChefs(Object.values(chefMap));
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchData();

    // load user
    setUser({
      name: localStorage.getItem("userName") || "User",
      phone: localStorage.getItem("userPhone") || "",
      address: localStorage.getItem("userAddress") || "",
      dob: localStorage.getItem("userDob") || ""
    });
  }, []);

  // 🔥 SAVE PROFILE
  const handleSave = async () => {
    localStorage.setItem("userName", user.name);
    localStorage.setItem("userPhone", user.phone);
    localStorage.setItem("userAddress", user.address);
    localStorage.setItem("userDob", user.dob);

    await setDoc(doc(db, "users", user.phone), user);

    setShowProfile(false);
    alert("Profile updated ✅");
  };

  // 🔥 PLACE ORDER
  const placeOrder = async (food) => {
    const phone = localStorage.getItem("userPhone");

    await addDoc(collection(db, "orders"), {
      userPhone: phone,
      foodName: food.name,
      date: new Date().toISOString()
    });
  };

  // 🎂 CHECK BIRTHDAY OFFER
  const checkBirthdayOffer = async () => {
    const phone = localStorage.getItem("userPhone");
    const dob = localStorage.getItem("userDob");

    if (!dob) return false;

    const today = new Date().toISOString().slice(5, 10);
    const userDob = dob.slice(5, 10);

    if (today !== userDob) return false;

    const q = query(
      collection(db, "orders"),
      where("userPhone", "==", phone)
    );

    const snap = await getDocs(q);

    return snap.size >= 10;
  };

  // 🔍 SEARCH FOOD
  const filteredFoods = foods.filter(food =>
    food.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      {/* 🔝 TOP BAR */}
      <div style={styles.topBar}>
        <h2>🍛 Home Food</h2>

        <input
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        <div style={styles.profileBtn} onClick={() => setShowProfile(true)}>
          👤 {user.name}
        </div>
      </div>

      {/* 🎁 OFFERS */}
      <div style={styles.offers}>
        🎉 50% OFF | Free Delivery above ₹199
      </div>

      {/* 🔥 CONTENT */}
      {search ? (
        <div style={styles.grid}>
          {filteredFoods.map((food, i) => (
            <div
              key={i}
              style={styles.card}
              onClick={async () => {
                const isEligible = await checkBirthdayOffer();

                if (isEligible) {
                  alert("🎉 Birthday Offer! 50% OFF applied");
                } else {
                  alert("Order placed");
                }

                placeOrder(food);
              }}
            >
              <img src={food.image} style={styles.img} alt="" />
              <div style={styles.info}>
                <h3>{food.name}</h3>
                <p style={{ color: "#8b5e3c" }}>By {food.chefName}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.grid}>
          {chefs.map((chef, i) => (
            <div
              key={i}
              style={styles.card}
              onClick={() =>
                navigate(`/menu/${encodeURIComponent(chef.id)}`)
              }
            >
              <img src={chef.image} style={styles.img} alt="" />
              <div style={styles.info}>
                <h3>{chef.chefName}</h3>
                <p>Home Kitchen</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 👤 PROFILE MODAL */}
      {showProfile && (
        <div style={styles.modal}>
          <div style={styles.modalBox}>
            <h3>Edit Profile</h3>

            <input
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              placeholder="Name"
              style={styles.input}
            />

            <input
              value={user.phone}
              onChange={(e) => setUser({ ...user, phone: e.target.value })}
              placeholder="Phone"
              style={styles.input}
            />

            <input
              value={user.address}
              onChange={(e) => setUser({ ...user, address: e.target.value })}
              placeholder="Location"
              style={styles.input}
            />

            <input
              type="date"
              value={user.dob}
              onChange={(e) => setUser({ ...user, dob: e.target.value })}
              style={styles.input}
            />

            <button onClick={handleSave} style={styles.saveBtn}>
              Save
            </button>

            <button onClick={() => setShowProfile(false)} style={styles.cancelBtn}>
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  page: { padding: "20px", background: "#fafafa" },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px"
  },

  search: {
    padding: "10px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  profileBtn: {
    background: "#8b5e3c",
    color: "white",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  offers: {
    background: "#8b5e3c",
    color: "white",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "20px",
    textAlign: "center"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "white",
    borderRadius: "15px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
  },

  img: {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  },

  info: { padding: "10px" },

  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  modalBox: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "300px"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  saveBtn: {
    marginTop: "10px",
    background: "#8b5e3c",
    color: "white",
    padding: "10px",
    width: "100%",
    border: "none",
    borderRadius: "6px"
  },

  cancelBtn: {
    marginTop: "10px",
    background: "#ccc",
    padding: "10px",
    width: "100%",
    border: "none",
    borderRadius: "6px"
  }
};

export default FoodList;