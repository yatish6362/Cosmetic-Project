import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { user,loading } = useContext(AuthContext);

   if (loading) {
    return <h3 className="text-center m-0 align-items-center justify-content-center d-flex bg-black  w-100 text-white" style={{minHeight:"100vh"}}>Loading...</h3>;
  }
  

  return user ? children : <Navigate to="/adminlogin"  />;
};

export default ProtectedRoute;