import React, { Children, createContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const UserDataContext=createContext()

const UserAuthProvider = ({children}) => {
    const navigate=useNavigate()
    const [user, setUser] = useState({})
    const [loading, setLoading] = useState(true)

    const loginUser=async(userData)=>{
         try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/userinfo/userlogin`,
        userData,
        {
          withCredentials: true, // required if backend sends cookies
        }
      );
      setUser(res.data.user)
      alert("Login Successful");
      navigate('/')
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Login Failed");
    }
    }
    const logoutUser=async()=>{
      await axios.get(`${import.meta.env.VITE_API_URL}/api/userinfo/user-logout`,{withCredentials:true})
        .then((res)=>{
            alert(res.data.message)
            setUser(null);
            navigate("/userlogin")
        })
        .catch((err)=>{
            console.log(err);
            
        })
        
    }
    useEffect(() => {
  async function getUserDetails(){
   await axios.get(`${import.meta.env.VITE_API_URL}/api/userinfo/user/getme`, {
    withCredentials: true
  })
  .then((res) => {
    setUser(res.data.user);
  })
  .catch(() => {
    setUser(null);
  })
  .finally(()=>{
    setLoading(false)
  })
  }
  getUserDetails()
}, []);
  return (
    <UserDataContext.Provider value={{user,setUser,loading,setLoading,loginUser,logoutUser}}>
        {children}
    </UserDataContext.Provider>
  )
}

export default UserAuthProvider