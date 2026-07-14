import { useEffect } from "react";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";
import Footer from "../components/footer";
import Header from "../components/header";

export default function Gallery(){
useEffect(() => {
    const lightbox = GLightbox({
      selector: ".glightbox",
    });

    return () => {
      lightbox.destroy();
    };
  }, []);

    return(
        <section>
    <div className="container">
      <div className="row py-4">
        <div className="col py-2 ">
          <h1 className="text-center">Gallery</h1>
        </div>
      </div>
      <div className="row">
        <div className="col text-center">
          <h6 className="py-2">TOP RATED</h6>
          <h1 className="py-2">Our Bestsellers</h1>
        </div>
      </div>


      <div className="row my-5 py-5 px-5 imgtrg">
        <div className="col-lg-4">
          <div className="imgg1">
            <a href="images/spa.jpg" className="glightbox" data-gallery="gallery1">
              <img src="/images/spa.jpg" alt=""/>
            </a>
          </div>

          <div className="imgg2">
            <a href="images/inter.jpg" className="glightbox" data-gallery="gallery1">
              <img src="/images/inter.jpg" alt=""/>
            </a>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="imgg3">
            <a href="images/inter2.jpg" className="glightbox" data-gallery="gallery1">
              <img src="/images/inter2.jpg" alt=""/>
            </a>
          </div>

          <div className="imgg4">
            <a href="images/inter3.jpg" className="glightbox" data-gallery="gallery1">
              <img src="/images/inter3.jpg" alt=""/>
            </a>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="imgg5">
            <a href="images/serumblue.jpg" className="glightbox" data-gallery="gallery1">
              <img src="/images/serumblue.jpg" alt=""/>
            </a>
          </div>

          <div className="imgg6">
            <a href="images/serumin.jpg" className="glightbox" data-gallery="gallery1">
              <img src="/images/serumin.jpg" alt=""/>
            </a>
          </div>
        </div>
      </div>

    </div>
  
  </section>
    )
}