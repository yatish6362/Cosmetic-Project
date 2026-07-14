import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CartContext } from "./CartProvider";
import { WishlistContext } from "./wishlistProvider";

const shop = () => {
  const { addItem } = useContext(CartContext);
  const { addItemToWishlist } = useContext(WishlistContext);
  const [data, setdata] = useState([]);
  const [category, setCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchData() {
      await axios
        .get(`${import.meta.env.VITE_API_URL}/api/product/viewProducts`)
        .then((res) => {
          setdata(res.data.totalProducts);
        })
        .catch((err) => {
          console.log(err);
        });
    }

    fetchData();
  }, []);

  const filteredProducts = data.filter((item) => {
  const matchesCategory =
    category === "" ||
    item.category.toLowerCase() === category.toLowerCase();

  const matchesSearch =
    item.productName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-12">
          <h1 className="text-center my-5">Shop</h1>
        </div>
      </div>
      <div className="row p-3 mb-5 d-flex align-items-center">
        <div className="col-lg-3 col-12">
          <h5 className="text-secondary">  Showing {filteredProducts.length} out of {data.length} products</h5>
        </div>

        <div className="col-lg-5 col-12">
          <input
            type="text"
            className="form-control p-2 "
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="col-lg-1 col-3 d-flex">
          <i className="bi bi-grid fs-3 mx-2"></i>
          <i className="bi bi-list fs-3 text-secondary mx-2"></i>
        </div>
        <div className="col-lg-2 col-9">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Face Care">Face Care</option>
            <option value="Hair Care">Hair Care</option>
            <option value="Body Care">Body Care</option>
            <option value="Foot Care">Foot Care</option>
            <option value="Nail Care">Nail Care</option>
          </select>
        </div>
        <div className="col-lg-1 col-12 bg-black text-white rounded text-center py-2">
          <i className="bi bi-sliders me-1"></i>
          Filters
        </div>
      </div>
      <div className="row p-5">
        {filteredProducts.length > 0
          ? filteredProducts.map((obj, index) => (
              <div key={index} className="col-lg-3">
                <Link to={`/productdetail/${obj._id}`}>
                  <img src={obj.images[0]} className="h-50 w-100" alt="" />
                </Link>

                <h6
                  className="py-2 text-center rounded m-1"
                  style={{ width: "120px", backgroundColor: "lightgrey" }}
                >
                  {obj.skinType}
                </h6>
                <h6 className="p-1">{obj.productName}</h6>
                <h6 className="border border-black p-1 rounded fw-bold w-25 text-center mx-2">
                  {obj.size}
                </h6>
                <div className="d-flex p-1 mt-4">
                  <h6
                    className="text-secondary"
                    style={{ textDecoration: "line-through" }}
                  >
                    MRP {obj.mrp}/-
                  </h6>
                  <h6 className="fw-bold ms-2">Price {obj.sellPrice}/-</h6>
                </div>
                <div className="d-flex justify-content-between">
                  <button
                    className="btn btn-success mt-3 ms-2"
                    onClick={async () => {
                      const success = await addItem(obj._id);
                      if (success) {
                        alert("Product added to cart");
                      }
                    }}
                  >
                    ADD TO CART
                  </button>
                  <button
                    className="btn btn-light mt-3 me-2"
                    onClick={async () => {
                      const success = await addItemToWishlist(obj._id);

                      if (success) {
                        alert("Product added to Wishlist");
                      }
                    }}
                  >
                    <i className="bi bi-bookmark"></i>SAVE FOR LATER
                  </button>
                </div>
              </div>
            ))
          : ""}
      </div>
    </div>
  );
};

export default shop;
