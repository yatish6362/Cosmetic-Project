import React, { useEffect } from "react";
import UASidebar from "../components/UASidebar";
import axios from "axios";
import { useState } from "react";

const MyOrders = () => {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [image, setImage] = useState(null);
  const [orders, setOrders] = useState([]);

  async function updateStatus(orderId) {
    const isConfirm = window.confirm("Do you want confirm for cancel");

    if (!isConfirm) {
      return;
    }

    await axios
      .get(`${import.meta.env.VITE_API_URL}/api/orders/cancel-order`, {
        withCredentials: true,
        params: {
          orderId: orderId,
        },
      })
      .then((res) => {
        getAllOrders();
      })
      .catch((err) => {
        console.log(err.response.data);
      });
  }

  async function addReviewToProduct(e) {
    e.preventDefault();
    if (!selectedProductId || !rating || !review || !image) {
      alert("All fields are required");
      return;
    }

    const formData = new FormData();

    formData.append("productId", selectedProductId);
    formData.append("rating", rating);
    formData.append("review", review);
    formData.append("image", image);

    await axios
      .post(
        `${import.meta.env.VITE_API_URL}/api/product/add-review-to-product`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      )
      .then((res) => {
        alert(res.data.message);
        setShowReviewModal(false);
        setRating(5);
        setReview("");
        setImage(null);
      })
      .catch((err) => {
        console.log(err.response.data);
      });
  }

  async function getAllOrders() {
    await axios
      .get(`${import.meta.env.VITE_API_URL}/api/orders/get-all-orders`, {
        withCredentials: true,
      })
      .then((res) => {
        setOrders(res.data.allOrders);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  useEffect(() => {
    getAllOrders();
  }, []);
  return (
    <div className="container">
      <div className="row">
        <UASidebar />
        <div className="col-lg-9 shadow my-5 rounded-4">
          {orders.length == 0 ? (
            <div className="d-flex justify-content-center">
              <h3
                style={{ fontFamily: "fangsong" }}
                className="fw-semibold my-5"
              >
                You don't placed any order yet
              </h3>
            </div>
          ) : (
            orders.map((order, index) =>
              order.products.map((item, index) => (
                <div key={index} className="row shadow my-4 mx-3 d-flex">
                  <div className="col-lg-2 col-5">
                    <img
                      src={item?.product?.images[0]}
                      className="rounded-4 my-2"
                      alt=""
                      style={{ height: "150px" }}
                    />
                  </div>
                  <div className="col-lg-7 col-7 p-2">
                    <h6 className="mt-2">{item?.product?.productName}</h6>
                    <p
                      className=" rounded-4 col-lg-3 col-6 text-center ms-2"
                      style={{ backgroundColor: "Lightgray" }}
                    >
                      {item?.product?.category}
                    </p>
                    <div className="d-flex gap-3">
                      <p className="m-0">Size :{item?.product?.size}</p>
                      <p className="m-0">Price: {item?.product?.sellPrice}/-</p>
                    </div>
                    <div className="d-flex align-items-center gap-lg-3">
                      <p className=" mt-2">Quantity: {item.quantity}pc</p>
                      {order.deliveryStatus == "pending" ||
                      order.deliveryStatus == "shipped" ? (
                        <button
                          onClick={() => {
                            updateStatus(order._id);
                          }}
                          className="btn btn-danger py-1 px-2"
                          style={{ fontSize: "13px" }}
                        >
                          Cancel order
                        </button>
                      ) : (
                        ""
                      )}
                      {order.deliveryStatus=='completed'?
                      (<button
                        className="btn btn-success py-1 px-2"
                        onClick={() => {
                          setSelectedProductId(item.product._id);
                          setShowReviewModal(true);
                        }}
                        style={{ fontSize: "13px" }}
                      >
                        Add review
                      </button>):""}
                    </div>
                  </div>
                  <div className="col-lg-3 d-flex flex-column justify-content-center align-items-center py-2">
                    <div className="d-flex align-items-center">
                      <i className="fs-3 bi bi-dot text-danger"></i>
                      <p className="m-0 fw-semibold">
                        Delivery {order.deliveryStatus}
                      </p>
                    </div>
                    <p style={{ fontSize: "13px" }} className="m-0 ps-3">
                      Expected in 3 Days
                    </p>
                    <p style={{ fontSize: "13px" }} className="m-0 ps-3">
                      Payment Status : {order.paymentStatus}
                    </p>
                    <p style={{ fontSize: "13px" }} className="m-0 ps-3">
                      City : {order.address?.city}
                    </p>
                  </div>
                </div>
              )),
            )
          )}
        </div>
      </div>
      {showReviewModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-5"
          style={{
            background: "rgba(0,0,0,0.5)",
            zIndex: 9999,
          }}
        >
          <div
            className="bg-white p-4 rounded shadow"
            style={{ width: "400px" }}
          >
            <h4 className="mb-3">Add Review</h4>

            <form onSubmit={addReviewToProduct}>
              <div className="mb-3">
                <label>Rating</label>
                <select
                  className="form-select"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                >
                  <option value={5}>5 ⭐</option>
                  <option value={4}>4 ⭐</option>
                  <option value={3}>3 ⭐</option>
                  <option value={2}>2 ⭐</option>
                  <option value={1}>1 ⭐</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Review</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Upload Image</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                  required
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowReviewModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-success">
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
