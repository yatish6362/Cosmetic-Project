import React, { useState } from "react";
import "../ForgotPassword.css";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const ForgotPassword = () => {
  const navigate=useNavigate()
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSendOtp = async(e) => {
    e.preventDefault();

    await axios.post(`${import.meta.env.VITE_API_URL}/api/userinfo/forgot-password`,{email})
    .then((res)=>{
      alert(res.data.message)
        setStep(2);
    })
    .catch((error)=>{
      alert(error.response.data.message||"Enter valid email");
    })
  
  };

  const handleResetPassword = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/userinfo/reset-password`,
      { email, otp, newPassword }
    );

    alert(res.data.message);

    navigate("/userlogin");
  } catch (error) {
    alert(error.response?.data?.message || "Something went wrong retry");
  }
};

  return (
    <div className="fp-page">
      <div className="fp-card">
        <h2 className="fp-title">Forgot Password</h2>
        <p className="fp-subtitle">
          {step === 1
            ? "Enter your email to receive OTP"
            : "Enter OTP and new password"}
        </p>

        {step === 1 ? (
          <form onSubmit={handleSendOtp}>
            <div className="mb-3">
              <label className="fp-label">Email Address</label>
              <input
                type="email"
                className="form-control fp-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn fp-btn w-100">
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword}>
            <div className="mb-3">
              <label className="fp-label">Email Address</label>
              <input
                type="email"
                className="form-control fp-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="fp-label">OTP</label>
              <input
                type="text"
                className="form-control fp-input"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="fp-label">New Password</label>
              <input
                type="password"
                className="form-control fp-input"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn fp-btn w-100">
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;