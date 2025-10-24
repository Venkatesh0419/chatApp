// src/components/ChatScreen.jsx
import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

function ChatScreen({ chat, userId, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Real-time messages
  useEffect(() => {
    const q = query(
      collection(db, "chats", chat.id, "messages"),
      orderBy("timestamp")
    );
    const unsub = onSnapshot(q, snapshot => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsub;
  }, [chat.id]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    await addDoc(collection(db, "chats", chat.id, "messages"), {
      text: input,
      sender: userId,
      timestamp: serverTimestamp(),
    });

    setInput("");
  };

  return (
    <div className="chat-screen">
      <button onClick={onBack}>Back</button>
      <h2>{chat.name}</h2>
      <div className="messages">
        {messages.map(msg => (
          <div
            key={msg.id}
            style={{
              textAlign: msg.sender === userId ? "right" : "left",
              padding: "5px 10px",
              margin: "5px",
              backgroundColor: msg.sender === userId ? "#dcf8c6" : "#fff",
              borderRadius: "10px",
              maxWidth: "60%",
              alignSelf: msg.sender === userId ? "flex-end" : "flex-start",
            }}
          >
            <small>{msg.sender}</small>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message"
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatScreen;
