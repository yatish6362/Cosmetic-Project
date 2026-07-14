import React, { useContext, useEffect } from "react";
import { CartContext } from "./CartProvider";
import { WishlistContext } from "./wishlistProvider";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate=useNavigate()
  const { cartItems, addItem, removeItem, getCartItems,deleteProduct } = useContext(CartContext);
  const {wishlistItems,addItemToWishlist,getWishlistItems,deleteProductOfWishlist } = useContext(WishlistContext);

  const totalMrp =
  cartItems?.products?.reduce(
    (total, item) => total + item.product.mrp * item.quantity,
    0
  ) || 0;

  const totalSellPrice =
  cartItems?.products?.reduce(
    (total, item) => total + item.product.sellPrice * item.quantity,
    0
  ) || 0;

  const totalDiscount =(totalMrp-totalSellPrice)

const shipping = totalSellPrice < 1000 ? 50 : 0;

const total = totalSellPrice + shipping;

  useEffect(() => {
    // Fetch cart items when the component mounts
    getCartItems();
  }, []);
  
  useEffect(() => {
    // Fetch cart items when the component mounts
    getWishlistItems();
  }, []);

 
  return (
    <div className="container-fluid">
      {/* Heading */}
      <div className="row">
        <div className="col-lg-12">
          <h1 className="text-center my-5">Shopping Cart</h1>
        </div>
      </div>

      <div className="row p-4">
        {/* Cart Items */}
        <div className="col-lg-8">
  {cartItems?.products?.map((item,index) => (
    <div key={index} className="card p-3 mb-4" key={item.product._id}>
      <div className="row align-items-center">
        <div className="col-lg-2">
          <img
            src={item.product.images[0]}
            className="img-fluid rounded"
            alt={item.product.productName}
          />
        </div>

        <div className="col-lg-4">
          <h5>{item.product.productName}</h5>
          <p className="text-secondary mb-0">
            {item.product.category}
          </p>
        </div>

        <div className="col-lg-1">
          <h6>Mrp ₹{item.product.mrp}</h6>
        </div>

        <div className="col-lg-1">
          <h6>Price ₹{item.product.sellPrice}</h6>
        </div>

         <div className="col-lg-1">
          <h6>Size: {item.product.size}</h6>
        </div>

        <div className="col-lg-2">
          <div className="d-flex align-items-center">
            <button
              className="btn btn-outline-dark btn-sm"
              onClick={() =>
                removeItem(item.product._id)
              }
            >
              -
            </button>

            <span className="mx-3">{item.quantity}</span>

            <button
              className="btn btn-outline-dark btn-sm"
              onClick={() =>
                addItem(item.product._id)
              }
            >
              +
            </button>
          </div>
        </div>

        <div className="col-lg-1 d-flex justify-content-sm-center gap-2 pe-5">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() =>{
                addItemToWishlist(item.product._id)
                deleteProduct(item.product._id)
              }
              }
          >
            <i className="bi bi-bookmark"></i>
          </button>
          <button
            className="btn btn-danger btn-sm"
            onClick={() =>
                deleteProduct(item.product._id)
              }
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  ))}
  {cartItems?.products?.length === 0 && (
    <h3 className="text-center p-5 fw-semibold shadow-sm rounded">Your cart is empty.</h3>
  )}
</div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-4">Order Summary</h4>

            <div className="d-flex justify-content-between mb-3">
              <span>Total Mrp</span>
              <span>₹{totalMrp}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span>Total Price</span>
              <span>₹{totalSellPrice}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span>Discount</span>
              <span>₹{totalDiscount}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span>GST </span>
              <span>₹0</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold mb-4">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button className="btn btn-success w-100" onClick={()=>{navigate('/checkout',{state:{total}})}}>
              Proceed To Checkout
            </button>
          </div>
        </div>
      </div>

      <div className="row px-4 mt-5">
  <div className="col-lg-12">
    <h3 className="mb-5 py-4  bg-light rounded-4 col-lg-3 text-center">
      <i className="bi bi-bookmark me-2"></i>
      Saved For Later
    </h3>
  </div>

  {wishlistItems?.products?.map((item, index) => (
    <div key={index} className="col-lg-12 mb-3">
      <div
        className="card shadow-sm"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        <div className="card-body">
          <div className="row align-items-center">
            {/* Product Image */}
            <div className="col-lg-2">
              <img
                src={item.product.images[0]}
                alt={item.product.productName}
                className="img-fluid rounded"
              />
            </div>

            {/* Product Details */}
            <div className="col-lg-4">
              <h5 className="fw-bold">{item.product.productName}</h5>
              <p className="text-muted mb-1">
                {item.product.category}
              </p>
              <small className="text-secondary">
                Size: {item.product.size}
              </small>
            </div>

            {/* Pricing */}
            <div className="col-lg-2 text-center">
              <h5 className="mb-1 text-decoration-line-through text-muted">
                ₹{item.product.mrp}
              </h5>
              <h3 className="text-success">
                ₹{item.product.sellPrice}
              </h3>
            </div>

            {/* Actions */}
            <div className="col-lg-4 d-flex justify-content-center gap-4 ">
              <button
                className="btn btn-success me-2"
                onClick={() => {addItem(item.product._id)
                  deleteProductOfWishlist(item.product._id)}
                }
              >
                Move To Cart
              </button>

              <button
                className="btn btn-danger px-4"
                onClick={() =>
                  deleteProductOfWishlist(item.product._id)
                }
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ))}

  {wishlistItems?.products?.length === 0 && (
    <div className="col-lg-12">
      <div className="alert alert-light text-center">
        No items saved for later.
      </div>
    </div>
  )}
</div>

     
    </div>
  );
};

export default Cart;