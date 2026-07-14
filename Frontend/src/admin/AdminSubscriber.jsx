import React, { useEffect, useState } from 'react'
import $ from 'jquery'
import "datatables.net-bs5"
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css"
import axios from "axios";
const AdminSubscriber = () => {
    const [data, setdata] = useState()
    useEffect(()=>{
    async function fetchData() {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/email/emaildetail`)
      .then((res)=>{
        setdata(res.data.emaildata)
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
              Admin Subscriber Page
            </span>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container-fluid p-4">

          {/* Table */}
          <div className="card mt-5 shadow border-0">
            <div className="card-body">
              <h4 className="mb-4">Subscriber Information</h4>

              <div className="table-responsive">
                <table className="table table-hover" id='stable'>
                <thead>
                  <tr>
                    <th>Sr.no</th>
                    <th>Email</th>
                    <th>CreatedAt</th>
                  </tr>
                </thead>

                <tbody>
                  {
                  data?
                  data.map((obj,index)=>(
                    <tr key={index}>
                    <td>{index+1}</td>
                    <td>{obj.email}</td>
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

export default AdminSubscriber