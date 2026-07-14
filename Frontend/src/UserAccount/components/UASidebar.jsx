import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserDataContext } from '../../pages/UserAuthProvider'

const UASidebar = () => {
  const {user,setUser,logoutUser}=useContext(UserDataContext)
  return (
    <div className="col-lg-3 d-lg-block d-none">
          <div className="shadow d-flex justify-content-center gap-3 p-2 my-5 align-items-center rounded-4">
            <div>
              <img
                className="rounded-circle"
                style={{ height: "50px" }}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-VJMy3VcZX7I7VpjcGLarJ8CcK0DzaLDN7q4DpIA5QQ&s=10"
                alt=""
              />
            </div>
            <div className="pt-2">
              <p className="m-0 text-secondary fw-semibold">Hello,</p>
              <h6 className='text-capitalize'>{user?.username}</h6>
            </div>
          </div>
          <div className="shadow my-5 rounded-4">
            <div className="d-flex justify-content-between align-items-center border-bottom p-2">
              <div className="ps-2">
                <i class="fs-4 bi bi-box"></i>
              </div>
              <div>
                 <Link className='text-decoration-none' to={'/myorders'}><h5 className="text-secondary pt-2">MY ORDERS</h5></Link>
              </div>
              <div className="pe-2">
                <i class="fs-4 text-secondary bi bi-caret-right-fill"></i>
              </div>
            </div>
            <div className="border-bottom">
              <div className="d-flex justify-content-center gap-3 align-items-center p-3">
                <div>
                  <i class="fs-4 bi bi-person-fill"></i>
                </div>
                <div>
                  <h6 className="text-secondary pt-2">ACCOUNT SETTINGS</h6>
                </div>
              </div>
              <div className="text-center text-secondary">
                <Link className='text-decoration-none' to={'/profile-information'}><p className='text-secondary '>Profile Information</p></Link>
                <Link className='text-decoration-none' to={'/manage-addresses'}><p className='text-secondary '>Manage Addresses</p></Link>
                <p>PAN Card Information</p>
              </div>
            </div>
            <div className="border-bottom">
              <div className="d-flex justify-content-center gap-3 align-items-center p-3">
                <div>
                  <i class="fs-4 bi bi-credit-card-fill"></i>
                </div>
                <div>
                  <h6 className="text-secondary pt-2">PAYMENTS</h6>
                </div>
              </div>
              <div className="text-center text-secondary">
                <p>Gifts Cards</p>
                <p>Saved UPI</p>
                <p>Saved Cards</p>
              </div>
            </div>
            <div className="border-bottom">
              <div className="fs-4 d-flex justify-content-center gap-3 align-items-center p-3">
                <div>
                  <i class="bi bi-folder2-open"></i>
                </div>
                <div>
                  <h6 className="text-secondary pt-2">MY STUFF</h6>
                </div>
              </div>
              <div className="text-center text-secondary">
                <p>My Coupons</p>
                <p>My Review & Ratings</p>
                <p>All Notifications</p>
                <Link className='text-decoration-none' to={'/mywishlist'}><p className='text-secondary '>My Wishlist</p></Link>
              </div>
            </div>
            <div className="d-flex align-items-center justify-content-center gap-3 p-3">
              <div>
                <i class="fs-4 bi bi-toggle-off"></i>
              </div>
              <div>
                <h5 className="text-secondary" onClick={logoutUser} style={{cursor:"pointer"}}>Logout</h5>
              </div>
            </div>
          </div>
        </div>
  )
}

export default UASidebar