import React, { useEffect, useState } from 'react'
import axios from "axios";
import AdminSidebar from './AdminSidebar';
import $ from 'jquery'
import "datatables.net-bs5"
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css"

const AdminFeedback = () => {
  const [data, setdata] = useState()
  useEffect(()=>{
    async function fetchData() {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/contact/contactdetail`)
      .then((res)=>{
        setdata(res.data.users)
      })
      .catch((err)=>{
        console.log(err);
        
      })
    }

    fetchData();
  },[])

  useEffect(()=>{
  if(data)
  {
    $("#stable").DataTable({
      destroy:true
    })
  }
})

  return (
   <div className="container-fluid">
      


      {/* Main Content */}
      <div className="flex-grow-1">

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4">
          <div className="container-fluid">
            <span className="navbar-brand mb-0 h1">
              Admin Feedback Page
            </span>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container-fluid p-4">

          {/* Table */}
          <div className="card mt-5 shadow border-0">
            <div className="card-body">
              <h4 className="mb-4">Contact Information</h4>

             <div className="table-responsive">
               <table className="table table-hover" id="stable">
                <thead>
                  <tr>
                    <th>Sr.no</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>CreatedAt</th>
                  </tr>
                </thead>

                <tbody>
                  {
                  data?
                  data.map((obj,index)=>(
                    <tr key={index}>
                    <td>{index+1}</td>
                    <td>{obj.name}</td>
                    <td>{obj.email}</td>
                    <td>{obj.message}</td>
                    <td>{obj.createdAt}</td>
                  </tr>
                  ))
                  :
                <tr>
        <td colSpan="5" className="text-center">
          No Data Available
        </td>
      </tr>
                }
                  
                </tbody>
              </table>
             </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default AdminFeedback