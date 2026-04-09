import React, { useState } from "react";

function ItemModal({ item, onClose, onAdd }) {

  // ✅ Handle both string & number price
  const defaultVariant = item.variants?.[0] || {
    name: "Regular",
    price: item.price || 0
  };

  const [selectedVariant, setSelectedVariant] = useState(defaultVariant);
  const [qty, setQty] = useState(1);

  // ✅ Convert price to number
  const price = Number(selectedVariant?.price) || 0;

  return (
    <div style={overlay}>
      <div style={card}>

        {/* NAME */}
        <h2 style={title}>{item.name}</h2>

        {/* VARIANTS */}
        <div style={variantBox}>
          {item.variants && item.variants.length > 0 ? (
            item.variants.map((v, i) => (
              <label key={i} style={variantItem}>
                <input
                  type="radio"
                  name="variant"
                  checked={selectedVariant?.name === v.name}
                  onChange={() => setSelectedVariant(v)}
                />
                {v.name} - ₹{v.price}
              </label>
            ))
          ) : (
            <p>Regular - ₹{item.price}</p>
          )}
        </div>

        {/* PRICE */}
        <h3 style={priceText}>₹{price}</h3>

        {/* QUANTITY */}
        <div style={qtyRow}>
          <button style={qtyBtn} onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <span style={qtyText}>{qty}</span>
          <button style={qtyBtn} onClick={() => setQty(qty + 1)}>+</button>
        </div>

        {/* ADD BUTTON */}
        <button
          style={addBtn}
          onClick={() => {
            onAdd({ ...item, selectedVariant }, qty);
            onClose();
          }}
        >
          Add ₹{qty * price}
        </button>

        {/* CLOSE */}
        <button style={closeBtn} onClick={onClose}>
          Close
        </button>

      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const card = {
  background: "#fff",
  borderRadius: "20px",
  width: "400px",
  maxWidth: "90%",
  padding: "25px",
  textAlign: "left"
};

const title = {
  color: "#5a3e2b",
  marginBottom: "10px"
};

const variantBox = {
  margin: "15px 0"
};

const variantItem = {
  display: "block",
  marginBottom: "8px",
  fontSize: "14px"
};

const priceText = {
  color: "#8b5e3c",
  margin: "10px 0"
};

const qtyRow = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "15px"
};

const qtyBtn = {
  width: "30px",
  height: "30px",
  cursor: "pointer"
};

const qtyText = {
  fontWeight: "bold"
};

const addBtn = {
  background: "#8b5e3c",
  color: "white",
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  border: "none",
  fontWeight: "bold"
};

const closeBtn = {
  marginTop: "10px"
};

export default ItemModal;