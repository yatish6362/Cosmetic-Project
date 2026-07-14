import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserDataContext } from "../pages/UserAuthProvider";

export default function Header(){
  const { user, logoutUser } = useContext(UserDataContext);
    return(
          <>
<div className="row py-2" id="first-row">
    <div className="col">
        <h6 className="text-white text-center">	Free shipping on all INR orders Rs 1000/- </h6>
    </div>
</div>
<div className="row p-0">
    <nav className="navbar navbar-expand-lg bg-body-tertiary py-4">
  <div className="container-fluid">
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav nav-links me-auto mb-2 mb-lg-0">
        <li className="nav-item">
            <Link to={'/'} className="nav-link px-3" >HOME</Link>
        </li>
        <li className="nav-item">
            <Link to={'/aboutus'} className="nav-link px-3">ABOUT US</Link>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle px-3" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            PRODUCT
          </a>
          <ul className="dropdown-menu">
            <li><Link to={'/shop'} className="dropdown-item">SHOP NOW</Link></li>  
            <li><Link to={'/blog'} className="dropdown-item">BLOG</Link></li>
          </ul>
        </li>
        <li className="nav-item">
        <Link to={'/gallery'} className="nav-link px-3">GALLERY</Link>
        </li>
        <li className="nav-item">
          <Link to={'/contactus'} className="nav-link px-3">CONTACT US</Link>
        </li>
      </ul>
      <div className="d-none d-lg-block position-absolute top-50 start-50 translate-middle">
      <Link className="navbar-brand fw-semibold fs-1" to={'/'}>GLOWING</Link>
      </div>
      <div className="d-flex align-items-center justify-content-center top-0 end-0 pt-4 pe-3 position-absolute gap-4">
    <Link to={'/shop'} className="text-black"><i className="fa-solid fa-magnifying-glass  fs-4"></i></Link>

 

   <div className="dropdown">
      <button
        className="btn dropdown-toggle border-0 px-0"
        type="button"
        data-bs-toggle="dropdown"
      >
        <i className="fa-solid fa-circle-user fs-4"></i>
      </button>

      <ul className="dropdown-menu dropdown-menu-end">
        {user ? (
          <>
            <li>
              <Link to={'/profile-information'} className="dropdown-item-text text-decoration-none">
                Hello, {user.username}
              </Link>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <Link to={'/myorders'} className="dropdown-item-text text-decoration-none">
                My Orders
              </Link>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <Link to={'/manage-addresses'} className="dropdown-item-text text-decoration-none">
                Add Address
              </Link>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <button
                className="dropdown-item"
                onClick={logoutUser}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link className="dropdown-item" to="/userlogin">
                Login
              </Link>
            </li>

            <li>
              <Link className="dropdown-item" to="/userregister">
                Register
              </Link>
            </li>
          </>
        )}
      </ul>
    </div>

    <Link to={'/mywishlist'} className="text-black"><i className="fa-regular fa-star  fs-4"></i></Link>

 <Link to={'/cart'} className="text-black"><i className="fa-solid fa-bag-shopping  fs-4"></i></Link>
</div>


    </div>
  </div>
</nav>
</div>
</>
    )
}