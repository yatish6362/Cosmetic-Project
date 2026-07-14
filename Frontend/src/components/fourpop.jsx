import { useState } from "react";
import { Link } from "react-router-dom";


function Popfour(props){
     const [currentImg, setCurrentImg] = useState(props.defaultImg);
    return(
        <div class="col-lg-3 col-6">
           <Link to={"/shop"}>
            <img
      src={currentImg} className="img-fluid"
      alt={props.altText}
      onMouseEnter={() => setCurrentImg(props.hoverImg)}
      onMouseLeave={() => setCurrentImg(props.defaultImg)} />
      </Link>
            <h6 className="fw-semibold">INR {props.price}/-</h6>
            <p>{props.name}</p>
            <p>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </p>
        </div>
    )
}

export default Popfour