import React, { useState, useEffect } from "react";
import "./App.css";
import { db } from "./firebase";
import { collection, addDoc, getDocs, doc, updateDoc, getDoc, setDoc } from "firebase/firestore";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: ""
  });

  const [dish, setDish] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [variantName, setVariantName] = useState("");
  const [variantPrice, setVariantPrice] = useState("");

  const [variants, setVariants] = useState([]);
  const [menu, setMenu] = useState([]);

  const [registered, setRegistered] = useState(false);

  const CLOUD_NAME = "dhz6lbaqo";
  const UPLOAD_PRESET = "food_upload";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: data,
      }
    );

    const result = await res.json();
    return result.secure_url;
  };

  const addVariant = () => {
    if (!variantName || !variantPrice) {
      alert("Enter variant and price");
      return;
    }

    setVariants([...variants, { name: variantName, price: variantPrice }]);
    setVariantName("");
    setVariantPrice("");
  };

  const addDish = () => {
    if (!dish || !image || variants.length === 0) {
      alert("Add dish name, image and at least one variant");
      return;
    }

    setMenu([
      ...menu,
      { name: dish, imageFile: image, preview: preview, variants: variants }
    ]);

    setDish("");
    setImage(null);
    setPreview(null);
    setVariants([]);
  };

  // ✅ UPDATED HERE (ONLY REQUIRED FIX ADDED)
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.location) {
      alert("Please fill all details");
      return;
    }

    if (menu.length === 0) {
      alert("Please add at least one dish");
      return;
    }

    try {

      // 🔥 REQUIRED FIX (SAVE CHEF PROFILE)
      await setDoc(doc(db, "chefs", form.email), {
        name: form.name,
        email: form.email,
        location: form.location,
        image: preview || "https://via.placeholder.com/300"
      });

      for (let item of menu) {
        const imageUrl = await uploadImage(item.imageFile);

        await addDoc(
          collection(db, "chefs", form.email, "menu"),
          {
            name: item.name,
            image: imageUrl,
            variants: item.variants,
            chefName: form.name,
            location: form.location,
            createdAt: new Date()
          }
        );
      }

      alert("Menu saved to Firebase ✅");
      setRegistered(true);

    } catch (error) {
      console.error(error);
      alert("Error ❌ " + error.message);
    }
  };

  if (registered) {
  return <h2>✅ Registered Successfully</h2>;
}

  return (
    <div className="container">
      <h1>👩‍🍳 Become a Home Chef</h1>

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} />
      <input name="location" placeholder="Location" onChange={handleChange} />

      <h3>Add Dish</h3>

      <input
        placeholder="Dish Name"
        value={dish}
        onChange={(e) => setDish(e.target.value)}
      />

      <input type="file" accept="image/*" onChange={handleImage} />

      {preview && (
        <img src={preview} alt="preview" style={{ width: "120px" }} />
      )}

      <input
        placeholder="Variant"
        value={variantName}
        onChange={(e) => setVariantName(e.target.value)}
      />

      <input
        placeholder="Price"
        value={variantPrice}
        onChange={(e) => setVariantPrice(e.target.value)}
      />

      <button onClick={addVariant}>Add Variant</button>
      <button onClick={addDish}>Add Dish</button>

      <div>
        {menu.map((item, index) => (
          <div key={index}>
            <img src={item.preview} width="100%" alt="dish" />
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>

      <button onClick={handleSubmit}>
        Register & Submit
      </button>
    </div>
  );
}

export default Register;