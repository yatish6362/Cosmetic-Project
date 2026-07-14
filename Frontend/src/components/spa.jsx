import { Link } from "react-router-dom";

export default function Sparep({product}){
    return(
       
       <div className="col-lg-4 col-6 text-center mb-2" >
         <Link to={"/shop"}>
          <img src={product.images[0]} alt="" className="img-fluid"/>
          </Link>
          <h6>INR {product.sellPrice}/-</h6>
          <p style={{fontSize:"14px",height:"50px"}}>{product.productName}</p>
          <p style={{fontSize:"10px"}}>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          </p>
          
        </div>
        
    )
}