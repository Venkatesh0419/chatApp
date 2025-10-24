// src/App.jsx
import React, { useState } from "react";
import MainScreen from "./components/MainScreen";
import ChatScreen from "./components/ChatScreen";

function App() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [userId] = useState(`User${Math.floor(Math.random() * 1000)}`); // random user for testing

  return (
    <div>
      {selectedChat ? (
        <ChatScreen
          chat={selectedChat}
          userId={userId}
          onBack={() => setSelectedChat(null)}
        />
      ) : (
        <MainScreen onSelectChat={chat => setSelectedChat(chat)} />
      )}
    </div>
  );
}

export default App;
