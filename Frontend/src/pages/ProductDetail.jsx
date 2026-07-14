import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { CartContext } from "./CartProvider";

const ProductDetail = () => {
  const [reviewPanelOpen, setReviewPanelOpen] = useState(false)
  const{ addItem}=useContext(CartContext);
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState("");
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/product/product/${id}`)
      .then((res) => {
        setProduct(res.data.product);
        setSelectedImage(res.data.product.images[0]);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  if (!product) return <h3>Loading...</h3>;

  return (
    <div className="container py-5">
      <div className="row py-5">
        <div className="col-lg-6">
          <img
            src={selectedImage}
            className="img-fluid ps-5"
            alt=""
          />
          <div className="d-flex">
           {product.images.map((img, index) => (
              <div className="col-lg-4 p-2" key={index}>
                <img
                  src={img}
                  alt=""
                  className={`img-fluid border ${
                    selectedImage === img ? "border-primary border-3" : ""
                  }`}
                  onClick={() => setSelectedImage(img)}
                />
              </div>
            ))}
        </div>
        </div>

        <div className="col-lg-6">
          <h2>{product.productName}</h2>

           <h6 className=' mt-4 py-2 text-center rounded m-1' style={{width:"120px",backgroundColor:"lightgrey"}}>{product.skinType}</h6>

          <h6 className="py-3">Size: {product.size}</h6>

          <h4>
            <span
              className="text-secondary me-3"
              style={{ textDecoration: "line-through" }}
            >
              ₹{product.mrp}
            </span>

            ₹{product.sellPrice}
          </h4>

          <button className="btn btn-success mt-3" onClick={() => addItem(product._id)}>
            ADD TO CART
          </button>

          <p className="py-5" dangerouslySetInnerHTML={{__html:product.description}}  ></p>
        </div>
      </div>
      <div className="row py-4 border px-3">
       <div className="col-lg-12 d-flex justify-content-between align-items-center px-4">
         <h5 style={{fontFamily:"cursive"}}>Ratings and Reviews 4.5 <i class="bi bi-star-fill pe-2 text-success"></i>based on 5 Reviews </h5>
        <div onClick={()=>{setReviewPanelOpen(!reviewPanelOpen)}}><i class="bi bi-chevron-compact-down fs-4"></i></div>
       </div>
       {reviewPanelOpen && (
        <>
        {product.reviews?.map((review,index)=>(
          <div className="col-lg-6 px-5 py-3 mt-3 d-flex gap-5 border rounded-5 p-1">
        <div className="row">
          <div className="col-lg-4">
            <img src={review.image} className="img-fluid" alt="" />
        </div>
       <div className="col-lg-8">
        <div className="border p-3 d-flex flex-column justify-content-between">
       <div>
         <div><p>Rating  {review.rating}.0 <i class="bi bi-star-fill pe-2 text-success"></i></p></div>
        <div>Review : <p className="text-capitalize">{review.review}</p></div>
        </div> 
        <div>
          <div>{review.user?.username}</div>
        <div>{new Date(review.createdAt).toLocaleDateString()}</div>
        </div>
      </div>
       </div>
        </div>
       </div>
        ))}
       
        </>
       )}
       
      </div>
    </div>
  );
};

export default ProductDetail;