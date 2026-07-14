import React, { useContext, useEffect, useState } from "react";
import UASidebar from "../components/UASidebar";
import axios from 'axios'
import { UserDataContext } from "../../pages/UserAuthProvider";
import bcrypt from 'bcryptjs'

const ProfileInformation = () => {
  const [oldPassword, setoldPassword] = useState('')
  const [newPassword, setnewPassword] = useState('')
  const {user,setUser}=useContext(UserDataContext)
  const handleSubmit=async(e)=>{
    e.preventDefault()
  
    await axios.post(`${import.meta.env.VITE_API_URL}/api/userinfo/user/update-information`,{user,newPassword,oldPassword},{withCredentials:true})
    .then((res)=>{
      alert(res.data.message)
    })
    .catch((err)=>{
      console.log(err);
      alert(err.response.data.message)
    })
  }

  const handleDeleteAccount=async()=>{
    const confirmDelete = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
    if (confirmDelete) {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/userinfo/user/delete-account`, { withCredentials: true })
        .then((res) => {
          alert(res.data.message);
          setUser('')
          // Redirect or perform other actions after successful deletion
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return (
    <div className="container">
      <div className="row">
        <UASidebar />
        <div className="col-lg-9 shadow my-5 rounded-4">
          <form className="p-5" onSubmit={handleSubmit}>
            <div className="d-flex flex-column gap-4">
              <div>
                <h5>Personal Information</h5>
                <div>
                  <input type="text" value={user.username} onChange={(e)=>{setUser((prev) => ({ ...prev, username: e.target.value }))}} className="bg-light border border-secondary-subtle p-2 mx-2 ps-3" style={{width:"250px"}}/>
                 
                </div>
              </div>
              <div>
                <h5>Email Address</h5>
                <div>
                  <input type="email" value={user.email} onChange={(e)=>{setUser((prev) => ({ ...prev, email: e.target.value }))}} className="bg-light border border-secondary-subtle p-2 mx-2 ps-3" style={{width:"250px"}}/>
                </div>
              </div>
              <div>
                <h5>Mobile Number</h5>
                <div>
                  <input type="Number" value={user.phoneNo} onChange={(e)=>{setUser((prev) => ({ ...prev, phoneNo: e.target.value }))}} className="bg-light border border-secondary-subtle p-2 mx-2 ps-3" style={{width:"250px"}}/>
                </div>
              </div>
              <div>
                <h5>Change Password</h5>
                <div className="d-flex flex-column flex-md-row">
                  <input type="password" placeholder="Enter old Password" value={oldPassword} onChange={(e)=>{setoldPassword(e.target.value)}} className="bg-light border border-secondary-subtle p-2 mx-2 ps-3" style={{width:"250px"}}/>
                  <input type="password" placeholder="Enter new Password" value={newPassword} onChange={(e)=>{setnewPassword(e.target.value)}} className="bg-light border border-secondary-subtle p-2 mx-2 ps-3" style={{width:"250px"}}/>
                </div>
              </div>
              <div>
                <button className="btn btn-danger ms-2 mt-2">Save Changes</button>
              </div>
            </div>
            
          </form>
          <div className="container">
            <div className="row px-5 pt-2 d-flex flex-column gap-2">
              <div className="col-lg-12">
                <h5>FAQs</h5>
              </div>
              <div className="col-lg-12">
                <p className="fw-semibold">What happens when I update my email address (or mobile number)?</p>
              </div>
              <div className="col-lg-12">
                <p>Your login email id (or mobile number) changes, likewise. You'll receive all your account related communication on your updated email address (or mobile number).</p>
              </div>
               <div className="col-lg-12">
                <p className="fw-semibold">When will my account be updated with the new email address (or mobile number)?</p>
              </div>
              <div className="col-lg-12">
                <p>It happens as soon as you confirm the verification code sent to your email (or mobile) and save the changes.</p>
              </div>
              
            </div>
            <div className="row ">
              <div className="col-lg-12 px-5 pt-3 ms-3">
                <p className="text-danger" style={{ cursor: "pointer" }} onClick={handleDeleteAccount}>
                  Delete Account
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInformation;
