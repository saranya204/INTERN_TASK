import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import stylelogin from "./login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      // backend login API
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        { email, password } // If using obtain_auth_token
      );
      console.log(response.data);
console.log("Sending:", email, password);
      // Save token
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("email", response.data.email);
    localStorage.setItem("role", response.data.role);

    alert("Login successful");

    // ADMIN / USER navigation
    if (response.data.email === "admin@gmail.com") {
      navigate("/admin");
    } else {
      navigate("/user");
    }

  } catch (error) {
    console.log(error.response?.data);
    alert("Invalid email or password");
  }
  };

  return (
    <div className={stylelogin.loginPage}>
      <h1 className={stylelogin.appTitle}>Intern Attendance Tracker</h1>
      <h3 className={stylelogin.pageTitle}>Login</h3>

      <div className={stylelogin.loginCard}>
       <input className={stylelogin.input} 
       value={email}
       onChange={(e) => setEmail(e.target.value)} />

<input className={stylelogin.input} 
value={password}
 onChange={(e) => setPassword(e.target.value)} />
        <button className={stylelogin.loginButton} onClick={login}>
          Login
        </button>

        <p className={stylelogin.signupText}>
          Don’t have an account?{" "}
          <Link className={stylelogin.signupLink} to="/signup">
            Signup here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
