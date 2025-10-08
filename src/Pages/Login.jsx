import React, { useState } from "react"; 
import { useNavigate } from "react-router-dom"; 
import '../App.css';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      alert("Please enter both email and password");
      return;
    }

    alert("Logged in Successfully ✅");
    navigate("/home");
  };

  return (
    <div className="login-container">
      <div className="login-card animate-fadeIn">
        <h2 className="text-center mb-4 text-uppercase">login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label mt-2">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label mt-2">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 btn-animated mt-3">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;