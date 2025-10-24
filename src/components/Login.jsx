import React from "react";
import "./Login.css";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp Logo"
          className="whatsapp-logo"
        />
        <h2>Welcome to WhatsApp Clone</h2>
        <p>Sign in to start chatting</p>
        <button className="login-btn">Sign in with Google</button>
      </div>
    </div>
  );
}

export default Login;
