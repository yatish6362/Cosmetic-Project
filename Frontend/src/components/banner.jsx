import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import {Link} from 'react-router-dom'


function Banner(){
    return(
        <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay= {{
          delay: 5000,
          disableOnInteraction: false,
        }}
    >
     <SwiperSlide><div className='position-relative'>
      <img src="/images/bg-slider-01.jpg" alt="" className='swiper-img-set'  />
      <div className='position-absolute top-0 start-0 d-none d-lg-block  pt-5 ps-5 mt-5 ms-5'>
        <h6 className="text-start text-black py-2 needspace">ESSENTIALS ITEMS</h6>
        <h5 className="display-5  text-black py-2 needspace2 fw-semibold">Beauty Inspired <br /> by Real Life</h5>
        <p className="fs-5 text-secondary py-2">Made using clean and non-toxic ingredients,our products are <br /> designed for everyone</p>
        <Link to={'/shop'} className="text-decoration-none px-5 py-3 mt-2 hoverkr">Shop Now</Link>
        </div>
     </div></SwiperSlide>
    
      <SwiperSlide><div className='position-relative'>
      <img src="/images/blog-13.jpg" alt="" className='swiper-img-set' />
      <div className='position-absolute top-0 start-0 d-none d-lg-block pt-5 ps-5 mt-5 ms-5'>
        <h6 className="text-start text-black py-2 needspace">ESSENTIALS ITEMS</h6>
        <h5 className="display-5  text-black py-2 needspace2 fw-semibold">Beauty Inspired <br /> by Real Life</h5>
        <p className="fs-5 text-secondary py-2">Made using clean and non-toxic ingredients,our products are <br /> designed for everyone</p>
        <Link  to={'/shop'} className="text-decoration-none px-5 py-3 mt-2 hoverkr">Shop Now</Link>
        </div>
     </div>  </SwiperSlide>      
    </Swiper>
    )
}
export default Banner