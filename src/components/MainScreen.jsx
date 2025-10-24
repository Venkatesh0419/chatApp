// src/components/MainScreen.jsx
import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

function MainScreen({ onSelectChat }) {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "chats"), snapshot => {
      setChats(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsub;
  }, []);

  return (
    <div className="main-screen">
      <h2>Chats</h2>
      <ul>
        {chats.map(chat => (
          <li key={chat.id} onClick={() => onSelectChat(chat)}>
            {chat.name || "Unnamed Chat"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MainScreen;
