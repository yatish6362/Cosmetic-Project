import React, { useState } from "react";
import axios from "axios";
import "../UserRegister.css";
import { Link } from "react-router-dom";

export const UserRegister = () => {
  const [step, setStep] = useState(1);

  const [otp, setOtp] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phoneNo: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/userinfo/register`,
        formData
      );

      alert(res.data.message);

      setStep(2);

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  const verifyOtp = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/userinfo/verify-otp`,
      {
        email: formData.email,
        otp
      },
      {
        withCredentials: true
      }
    );

    alert(res.data.message);

    setFormData({
      username: "",
      email: "",
      phoneNo: "",
      password: ""
    });

    setStep(1)

    setOtp("");

  } catch (error) {
    alert(error.response?.data?.message);
  }
};

  return (
    <div className="container-fluid user-register-page">
      <div className="container">
        <div className="row p-5">
          <div className="col-lg-6 col-12 offset-lg-3 mb-5 py-4 user-register-box">
            
            <div className="user-register-title">
              Sign Up
            </div>

            <div className="user-register-form">
              {step === 1 && (
                 <form onSubmit={handleSubmit}>
                
                <div className="user-register-group">
                  <label className="user-register-label">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    className="form-control user-register-input"
                    value={formData.username}
                    onChange={handleChange}
                  />
                </div>

                <div className="user-register-group">
                  <label className="user-register-label">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control user-register-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="user-register-group">
                  <label className="user-register-label">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phoneNo"
                    className="form-control user-register-input"
                    value={formData.phoneNo}
                    onChange={handleChange}
                  />
                </div>

                <div className="user-register-group">
                  <label className="user-register-label">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    className="form-control user-register-input"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-flex justify-content-center mt-4">
                  <button
                    type="submit"
                    className="user-register-btn"
                  >
                    Register
                  </button>
                </div>

                <p className="text-center mt-4">
                  Already have an account?{" "}
                  <Link
                    to="/userlogin"
                    className="user-register-link"
                  >
                    Login
                  </Link>
                </p>

              </form>
               )}

               {step === 2 && (
  <form onSubmit={verifyOtp}>
    <div className="user-register-group">
      <label className="user-register-label">
        Enter OTP
      </label>

      <input
        type="text"
        className="form-control user-register-input"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
    </div>

    <div className="d-flex justify-content-center mt-4">
      <button
        type="submit"
        className="user-register-btn"
      >
        Verify OTP
      </button>
    </div>
  </form>
               )}
             
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
