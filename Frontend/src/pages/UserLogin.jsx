import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../UserLogin.css";
import { UserDataContext } from "./UserAuthProvider";

const UserLogin = () => {
  const {loginUser}=useContext(UserDataContext)
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

  loginUser(userData)
  };

  return (
   <div className="user-login-page">
  <div className="user-login-card">
    <h2 className="user-login-title">Welcome Back</h2>
    <p className="user-login-subtitle">Sign in to continue</p>

    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="user-login-label">Email Address</label>
        <input
          type="email"
          name="email"
          className="form-control user-login-input"
          placeholder="Enter your email"
          value={userData.email}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="user-login-label">Password</label>
        <input
          type="password"
          name="password"
          className="form-control user-login-input"
          placeholder="Enter your password"
          value={userData.password}
          onChange={handleChange}
        />
        <Link
  to="/forgotpassword"
  className="text-danger text-decoration-none"
  style={{ fontSize: "14px" }}
>
  Forgot Password?
</Link>
      </div>

      <button
        type="submit"
        className="btn user-login-btn w-100"
      >
        Login
      </button>
    </form>

    <p className="text-center mt-4">
      Don't have an account?{" "}
      <Link
        to="/userregister"
        className="user-login-register-link"
      >
        Register
      </Link>
    </p>
  </div>
</div>
  );
};

export default UserLogin;