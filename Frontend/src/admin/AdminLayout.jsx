import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'

const AdminLayout = () => {
  return (
    <div className="container-fluid p-0">
      <div className="row m-0">
      <div className="col-lg-2 col-3 p-0">
        <AdminSidebar/>
        </div>
        <div className="col-lg-10 col-9 p-0">
        <Outlet/>
    </div>
    </div>
    </div>
  )
}

export default AdminLayout