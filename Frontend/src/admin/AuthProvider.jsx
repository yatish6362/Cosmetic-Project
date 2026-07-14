import { createContext, useEffect, useState } from "react"
import {useNavigate} from "react-router-dom"
import axios from 'axios'

export const AuthContext=createContext();

export const AuthProvider = ({children}) => {
   
    const[user,setuser]=useState(null)
      const [loading, setLoading] = useState(true);
    const navigate=useNavigate()

    const loginAction=async(data)=>{
        await axios.post(`${import.meta.env.VITE_API_URL}/api/admininfo/adminlogin`,data,{
          withCredentials: true,
        })
        .then((res)=>{
        setuser(res.data.user)
        navigate('/dashboard')
        alert(res.data.message)
        
        })
        .catch((err)=>{
            console.log(err);
            
        })
       
    }

    const logout=async()=>{
        await axios.get(`${import.meta.env.VITE_API_URL}/api/admininfo/adminlogout`,{withCredentials:true})
        .then((res)=>{
            alert(res.data.message)
        })
        .catch((err)=>{
            console.log(err);
            
        })
        setuser(null);
        navigate("/adminlogin")
    }

     useEffect(() => {
  async function getAdminDetails(){
   await axios.get(`${import.meta.env.VITE_API_URL}/api/admininfo/admin/getme`, {
    withCredentials: true
  })
  .then((res) => {
    setuser(res.data.user);
  })
  .catch(() => {
    setuser(null);
  })
  .finally(()=>{
    setLoading(false)
  })
  }
  getAdminDetails()
}, []);

  return (
   <AuthContext.Provider value={{user,loading,loginAction,logout}}>
    {children}
   </AuthContext.Provider>
  )
}


