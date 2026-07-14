import React, { useContext, useState } from 'react'
import '../adminpage.css'
import { AuthContext } from './AuthProvider'




export default function Adminpage() {
    const {loginAction}=useContext(AuthContext)
    const [username,setusername] = useState("")
    const [password,setpassword] = useState("")
    
    const login=(e)=>{
       e.preventDefault()
    
        loginAction({username:username,password:password})
    }
  return (
    <div className="container-fluid admin-page">
  <div className="container">
    <div className="row">
      <div className="col-lg-6 col-10 offset-1 offset-lg-3 admin-card my-5 p-5">
        
        <div className="admin-icon">
          <i className="fa fa-key" aria-hidden="true"></i>
        </div>

        <div className="admin-title">
          ADMIN PANEL
        </div>

        <div className="admin-form-wrapper">
          <form onSubmit={login}>
            <div className="admin-form-group">
              <label className="admin-label">USERNAME</label>
              <input
                type="text"
                className="form-control admin-input"
                value={username}
                onChange={(e) => setusername(e.target.value)}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">PASSWORD</label>
              <input
                type="password"
                className="form-control admin-input"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
              />
            </div>

            <div className="admin-btn-wrapper">
              <button
                type="submit"
                className="btn admin-login-btn"
              >
                 <i className="fa fa-sign-in me-2"></i>
                LOGIN
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  </div>
</div>
  )
}
