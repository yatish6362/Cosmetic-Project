import React, { useState } from 'react'
import AdminSidebar from './AdminSidebar';
import { useEffect } from 'react';
import axios from 'axios'

export const Adminpanel = () => {
  const [allOrders, setallOrders] = useState([])
  const [allusers, setallusers] = useState([])

  useEffect(()=>{
    axios.get(`${import.meta.env.VITE_API_URL}/api/orders/get-all-orders-for-admin`,{withCredentials:true})
    .then((res)=>{
      setallOrders(res.data.allOrders)
    })
    .catch((err)=>{
      console.log(err);
    })

     axios.get(`${import.meta.env.VITE_API_URL}/api/userinfo/user/get-all`,{withCredentials:true})
    .then((res)=>{
      setallusers(res.data.allUsers)
    })
    .catch((err)=>{
      console.log(err);
    })

  },[])

  const totalProducts = allOrders.reduce(
    (sum, order) => sum + order.products.length,
    0
);

  return (
    <div className='container-fluid'>

      {/* Main Content */}
      <div className="flex-grow-1">

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4">
          <div className="container-fluid">
            <span className="navbar-brand mb-0 h1">
              Admin Dashboard
            </span>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container-fluid p-4">
          <div className="row g-4">

            {/* Card 1 */}
            <div className="col-md-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <h5 className="card-title">Users</h5>
                  <h2>{allusers.length}</h2>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-md-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <h5 className="card-title">Products</h5>
                  <h2>{totalProducts}</h2>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-md-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <h5 className="card-title">Orders</h5>
                  <h2>{allOrders?.length}</h2>
                </div>
              </div>
            </div>

          </div>

          {/* Table */}
          <div className="card mt-5 shadow border-0">
            <div className="card-body">
              <h4 className="mb-4">Recent Orders</h4>

              <div className="table-responsive">
                <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer Name</th>
                    <th>Customer PhoneNo</th>
                    <th>DeliveryStatus</th>
                    <th>PaymentStatus</th>
                    <th>Amount</th>
                  </tr>
                </thead> 
                

                <tbody>
                  {allOrders.map((item,index)=>(
                  <tr>
                    <td>{item._id}</td>
                    <td>{item.user.username}</td>
                    <td>{item.user.phoneNo}</td>
                    <td>
                      <span className="badge bg-danger px-3">
                        {item.deliveryStatus}
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-success px-3">
                        {item.paymentStatus}
                      </span>
                    </td>
                    <td>{item.totalAmount}</td>
                  </tr>
                ))}

                </tbody>
              </table>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
