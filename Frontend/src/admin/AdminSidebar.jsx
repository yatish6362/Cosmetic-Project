import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import {
  House,
  ChatDots,
  People,
  PlusSquare,
  Box,
  List,
    JournalText,      // Blogs
  Eye,              // View Blog
  BoxArrowRight     // Logout
} from "react-bootstrap-icons";
import { AuthContext } from "./AuthProvider";

const AdminSidebar = () => {
  const {logout}=useContext(AuthContext)
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="btn  d-md-none m-1"
        onClick={() => setIsOpen(!isOpen)}
      >
        <List size={30} />
      </button>

      {/* Sidebar */}
      <div
        className={`bg-dark text-white p-3 min-vh-100 h-100 ${
          isOpen ? "d-block" : "d-none"
        } d-md-block`}
        // style={{
        //   width: window.innerWidth < 768 ? "70px" : "220px",
        // }}
      >
        <h5 className="text-center mb-4 d-none d-md-block">Admin</h5>

        <ul className="nav flex-column ">
          <li className="nav-item mb-3">
            <Link to="/dashboard" className="nav-link text-white">
              <House size={20} />
              <span className="ms-2 d-none d-md-inline">Dashboard</span>
            </Link>
          </li>

          <li className="nav-item mb-3">
            <Link to="/feedback" className="nav-link text-white">
              <ChatDots size={20} />
              <span className="ms-2 d-none d-md-inline">Contacts</span>
            </Link>
          </li>

          <li className="nav-item mb-3">
            <Link to="/subscriber" className="nav-link text-white">
              <People size={20} />
              <span className="ms-2 d-none d-md-inline">Subscribers</span>
            </Link>
          </li>

          <li className="nav-item mb-3">
            <Link to="/form" className="nav-link text-white">
              <PlusSquare size={20} />
              <span className="ms-2 d-none d-md-inline">Add Products</span>
            </Link>
          </li>

          <li className="nav-item mb-3">
            <Link to="/viewproduct" className="nav-link text-white">
              <Box size={20} />
              <span className="ms-2 d-none d-md-inline">View Products</span>
            </Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="/addblog" className="nav-link text-white">
              <JournalText size={20} />
              <span className="ms-2 d-none d-md-inline">Add Blogs</span>
            </Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="/viewblog" className="nav-link text-white">
              <Eye size={20} />
              <span className="ms-2 d-none d-md-inline">View Blogs</span>
            </Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="/vieworders" className="nav-link text-white">
              <Box size={20} />
              <span className="ms-2 d-none d-md-inline">View Orders</span>
            </Link>
          </li>
          <li className="nav-item mb-3">
            
              <span onClick={logout} style={{cursor:"pointer"}} className="ms-3"><BoxArrowRight size={20} className="text-danger"/><p className="d-none d-md-inline text-danger ps-2">Log out</p></span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default AdminSidebar;