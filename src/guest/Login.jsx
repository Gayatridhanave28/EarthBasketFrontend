import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../css/Login.css";

export default function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/user/login",
        loginData
      );

      alert("Login Successful");

      const user = response.data;

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "ROLE_ADMIN") {

        navigate("/admin/dashboard");

      } else {

        navigate("/user/home");

      }

    } catch (error) {

      alert("Invalid Email or Password");

      console.log(error);

    }

  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h2>Welcome Back</h2>

        <p>Login to continue shopping eco-friendly products.</p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={loginData.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={loginData.password}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="login-bttn"
          >
            Login
          </button>

        </form>

        <p className="register-link">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>




  );

}

