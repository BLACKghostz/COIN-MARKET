import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../App.css";
import { AuthContext } from "../../context/Authcontext";


function Log() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    axios
      .post("http://127.0.0.1:8000/apiLogin", {
        email,
        password,
        
          
      })
      .then((res) => {
        /*
          Expected response:
          {
            token: "...",
            user: { id, username, email }
          }
        */
        login(res.data.user); // Context
        localStorage.setItem("token", res.data.token);
        navigate("/posts");
      })
      .catch((err) => {
        if (err.response?.data?.errors) {
          setError(Object.values(err.response.data.errors).join(" "));
        } else {
          setError("Invalid email or password");
        }
      });
  };

  return (
    <div className="register-container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="register-btn">
          Login
        </button>
      </form>

      <button className="home-button" onClick={() => navigate("/")}>
        Home
      </button>

      <p>
        Don't have an account? <a href="/signup">Signup</a>
      </p>
    </div>
  );
}

export default Log;
