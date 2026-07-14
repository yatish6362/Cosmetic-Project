import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const AdminViewOrders = () => {
  const [allOrders, setallOrders] = useState([])

  async function updateStatus(orderId){
    const isConfirm=window.confirm("Do you want confirm for update")

    if(!isConfirm){
      return 
    }
    
    await axios.get('http://localhost:5000/api/orders/update-delivery-status',
    {
        withCredentials:true,
        params:{
            orderId:orderId
        }
    })
    .then((res)=>{
      getAllOrders()
    })
    .catch((err)=>{
      console.log(err.response.data);
    })
  }

  async function getAllOrders(){
    await axios.get(`${import.meta.env.VITE_API_URL}/api/orders/get-all-orders-for-admin`, { withCredentials: true })
      .then((res) => {
        setallOrders(res.data.allOrders)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    getAllOrders()
  }, [])

  const formatStatus = (status) => {
    if (!status) return 'N/A'
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleString()
  }

  return (
    <div className='container-fluid p-5'>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <div>
          <h3 className='mb-1' style={{fontFamily:"-apple-system"}}>Order Management</h3>
          <p className='text-muted mb-0'>Review all customer orders and delivery progress.</p>
        </div>
        <span className='badge bg-primary rounded-pill fs-6 '> {allOrders.length} Orders</span>
      </div>

      {allOrders.length === 0 ? (
        <div className='alert alert-info'>No orders have been placed yet.</div>
      ) : (
        <div className='row g-4'>
          {allOrders.map((order) => (
            <div className='col-12' key={order._id}>
              <div className='card shadow-sm border-0'>
                <div className='card-body'>
                  <div className='d-flex flex-column flex-lg-row justify-content-between gap-3'>
                    <div>
                      <div className='align-items-center gap-2 mb-2'>
                        <h5 className='mb-0'>Order #{order._id?.slice(-6).toUpperCase()}</h5>
                        <span className={`badge px-4 me-1 ${order.paymentStatus === 'paid' ? 'bg-success' : order.paymentStatus === 'pending' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                          {formatStatus(order.paymentStatus)}
                        </span>
                        <span className={`badge px-3 me-1 ${order.deliveryStatus === 'completed' ? 'bg-success' : order.deliveryStatus === 'pending' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                          {formatStatus(order.deliveryStatus)}
                        </span>
                        {order.deliveryStatus=='pending'?(<span onClick={()=>{updateStatus(order._id)}} className='bg-light border rounded p-1 fw-semibold' style={{cursor:"pointer",fontSize:"13px"}}>Want to shipped?</span>):(order.deliveryStatus=='shipped')?(<span onClick={()=>{updateStatus(order._id)}} className='bg-light border rounded p-1 fw-semibold' style={{cursor:"pointer",fontSize:"13px"}}>Want to delivered?</span>):""}
                      </div>
                      <p className='text-muted mb-2'>Placed on {formatDate(order.createdAt)}</p>
                      <p className='mb-1'><strong>Customer:</strong> {order.user?.username || 'N/A'}</p>
                      <p className='mb-1'><strong>Email:</strong> {order.user?.email || 'N/A'}</p>
                    </div>

                    <div className='text-lg-end'>
                      <h5 className='mb-1'>₹{order.totalAmount}</h5>
                      <small className='text-muted'>Total Amount</small>
                    </div>
                  </div>

                  <hr />

                  <div className='row g-3'>
                    <div className='col-lg-7'>
                      <h6 className='mb-2'>Products</h6>
                      <ul className='list-group'>
                        {order.products?.map((item, index) => (
                          <li key={index} className='list-group-item d-flex justify-content-between align-items-start'>
                            <div>
                              <div className='fw-semibold'>{item.product?.productName || 'Product'}</div>
                              <small className='text-muted'>Price :{item.product?.sellPrice}/-</small>
                            </div>
                            <span className='badge bg-secondary'>Qty: {item.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className='col-lg-5'>
                      <h6 className='mb-2'>Shipping Address</h6>
                      <div className='border rounded p-3 bg-light'>
                        <p className='mb-1'><strong>{order.address?.name || 'N/A'}</strong></p>
                        <p className='mb-1'>{order.address?.address || 'N/A'}</p>
                        <p className='mb-1'>
                          {order.address?.city || ''}{order.address?.city && order.address?.state ? ', ' : ''}{order.address?.state || ''}
                          {order.address?.pincode ? ` - ${order.address.pincode}` : ''}
                        </p>
                        <p className='mb-1'>{order.address?.phoneNo || 'N/A'}</p>
                        <p className='mb-0 text-uppercase'>{order.address?.addressType || ''}</p>
                      </div>
                    </div>
                  </div>

                  <div className='mt-3 small text-muted'>
                    <span>Payment ID: {order.razorpayPaymentId || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminViewOrders