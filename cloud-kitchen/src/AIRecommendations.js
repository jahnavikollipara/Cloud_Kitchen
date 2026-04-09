import React, { useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

function AIChat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    // show user message
    const newChat = [...chat, { type: "user", text: message }];
    setChat(newChat);

    // 🔥 FETCH DATA
    const foodSnap = await getDocs(collection(db, "foods"));
    const reviewSnap = await getDocs(collection(db, "reviews"));

    const foods = foodSnap.docs.map(doc => doc.data());
    const reviews = reviewSnap.docs.map(doc => doc.data());

    // 🔥 SIMPLE AI LOGIC
    let reply = "🤖 I am thinking...";

    const msg = message.toLowerCase();

    // 👉 find best food by rating
    const foodMap = {};

    reviews.forEach(r => {
      const key = r.chefName + "_" + r.foodName;

      if (!foodMap[key]) {
        foodMap[key] = {
          chefName: r.chefName,
          foodName: r.foodName,
          total: 0,
          count: 0,
        };
      }

      foodMap[key].total += r.rating;
      foodMap[key].count += 1;
    });

    const avgList = Object.values(foodMap).map(item => ({
      ...item,
      avg: item.total / item.count,
    }));

    const best = avgList.sort((a, b) => b.avg - a.avg)[0];

    // 🔥 AI RESPONSE
    if (msg.includes("best")) {
      reply = `👉 Best dish is ${best.foodName} from ${best.chefName} ⭐`;
    } else if (msg.includes("spicy")) {
      reply = `🔥 Try Chicken Curry or Biryani from top kitchens`;
    } else if (msg.includes("veg")) {
      reply = `🥦 Paneer Tikka is highly rated`;
    } else {
      reply = `🤖 Try ${best.foodName} from ${best.chefName}`;
    }

    // add AI reply
    setChat([...newChat, { type: "ai", text: reply }]);
    setMessage("");
  };

  return (
    <div style={chatBox}>
      <h2>🤖 AI Food Assistant</h2>

      <div style={chatArea}>
        {chat.map((c, i) => (
          <div
            key={i}
            style={c.type === "user" ? userMsg : aiMsg}
          >
            {c.text}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask AI (e.g. best food)"
          style={{ flex: 1, padding: "10px" }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

// 🎨 styles
const chatBox = {
  background: "#fff3e0",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "20px",
};

const chatArea = {
  maxHeight: "200px",
  overflowY: "auto",
  marginBottom: "10px",
};

const userMsg = {
  background: "#2196f3",
  color: "#fff",
  padding: "8px",
  borderRadius: "8px",
  margin: "5px",
  textAlign: "right",
};

const aiMsg = {
  background: "#eee",
  padding: "8px",
  borderRadius: "8px",
  margin: "5px",
};

export default AIChat;