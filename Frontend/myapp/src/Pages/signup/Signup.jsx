import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import stylesign from "./signup.module.css";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/signup/",
        { email, password }
      );
      alert("Signup successful. You can now login.");
      navigate("/login");
    } catch (error) {
      console.log(error.response?.data);
      alert("Error during signup");
    }
  };

  return (
    <div className={stylesign.loginPage}>
      <h1 className={stylesign.appTitle}>Intern Attendance Tracker</h1>
      <h3 className={stylesign.pageTitle}>Signup</h3>

      <div className={stylesign.loginCard}>
        <input
          className={stylesign.input}
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className={stylesign.input}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className={stylesign.loginButton} onClick={signup}>
          Signup
        </button>

        <p className={stylesign.signupText}>
          Already have an account?
          <Link className={stylesign.signupLink} to="/login">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
