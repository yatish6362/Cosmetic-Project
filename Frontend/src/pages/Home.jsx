import Banner from '../components/banner'
import Footer from '../components/footer'
import Popfour from '../components/fourpop'
import Header from '../components/header'
import Iconfour from '../components/icon'
import Sparep from '../components/spa'
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom'



function Home() {
  const [data, setdata] = useState([])
  useEffect(()=>{
    async function fetchData() {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/product/viewProducts`)
      .then((res)=>{
        setdata(res.data.totalProducts)
      })
      .catch((err)=>{
        console.log(err);
      })
    }
    fetchData();
  },[])

const featuredProducts1 = data.filter(product =>
  product.tags?.includes("featured")
).slice(0,4);

const featuredProducts2 = data.filter(product =>
  product.tags?.includes("featured")
).slice(2,6);

const featuredProducts3 = data.filter(product =>
  product.tags?.includes("featured")
).slice(1,5);

const saleProducts = data.filter(p =>
  p.tags?.includes("sale")
);

  return (
    <section>
<div className="row">
  <div className="col-lg-12">
  <Banner/>
  </div>
</div>
<div className="row">
    <div className="col text-center py-5">
        <h1 className="fs-1">Our Featured Products</h1>
        <h5 className="text-secondary">Get the skin you want to feel</h5>
    </div>
</div>
<div className="container">
 <Swiper
      // install Swiper modules
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay= {{
          delay: 5000,
          disableOnInteraction: false,
        }}
    >
      <SwiperSlide>
    <div className="row row-fea my-5">
      {featuredProducts1.map((product) => (
        <Popfour
          key={product._id}
          defaultImg={product.images[0]}
          hoverImg={product.images[1] || product.images[0]}
          altText={product.productName}
          price={product.sellPrice}
          name={product.productName}
        />
      ))}
    </div>
  </SwiperSlide>
  <SwiperSlide>
    <div className="row row-fea my-5">
      {featuredProducts2.map((product) => (
        <Popfour
          key={product._id}
          defaultImg={product.images[0]}
          hoverImg={product.images[1] || product.images[0]}
          altText={product.productName}
          price={product.sellPrice}
          name={product.productName}
        />
      ))}
    </div>
  </SwiperSlide>
  <SwiperSlide>
    <div className="row row-fea my-5">
      {featuredProducts3.map((product) => (
        <Popfour
          key={product._id}
          defaultImg={product.images[0]}
          hoverImg={product.images[1] || product.images[0]}
          altText={product.productName}
          price={product.sellPrice}
          name={product.productName}
        />
      ))}
    </div>
  </SwiperSlide>
   
    </Swiper>

       
<div className="row py-5 my-5">
  <div className="col-lg-6 position-relative ani-slide">
    <img src="/images/a.webp"  alt="" className='w-100 h-100' />
    <div className='position-absolute top-0 p-5'>
      <p className="fs-6">NEW COLLECTION</p>
    <h5 className="fs-2 ">Intensive Glow C+ <br />Serum</h5>
    <button type="button" className="btn-yaar p-2 px-4 mt-2">Explore More</button>
    </div>
  </div>
  <div className="col-lg-6 position-relative ani-slide mt-lg-0 mt-5">
    <img src="/images/b.webp"  alt="" className='w-100 h-100' />
    <div className='position-absolute top-0 p-5'>
      <h5 className="fs-2 ">25% Off Everything</h5>
   <p className="fs-5 mt-2 ">Makeup with extended range in <br /> colors for every human.</p>
    <button type="button" className="btn-yaar p-2 px-4 mt-2">Shop Sale</button>
    </div>
  </div>
</div>
    
    <div className="row my-5 iconcolor">
    
      <Iconfour />
    </div>
    </div>
    <div className="container-fluid awes">
      <div className="row">
        <div className="col text-center my-5">
          <h1>As seen in</h1>
        </div>
      </div>
      <div className="row text-center m-3 pb-5">
        <div className="col-lg-4">
          <img src="/images/asseen.png" alt=""/>
          <h5 className="my-5 ">Also the customer service is phenomenal. I would purchase again.</h5>
        </div>
        <div className="col-lg-4">
          <img src="/images/aseen.png" alt=""/>
          <h5 className="my-5">Great product line. Very attentive staff to deal with.</h5>
        </div>
        <div className="col-lg-4">
          <img src="/images/aseenn.png" alt=""/>
          <h5 className="my-5">Looking to affordably upgrade your everyday dinnerware? Look no further than e.Space</h5>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row text-center">
        <div className="col mt-5 mb-3">
          <h1>Customer Favourite Beauty Essentials</h1>
          <p className="fs-5 text-secondary">Made using clean, non-toxic ingredients, our products
are designed for everyone</p>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-6 position-relative py-2">
          <div className="col-lg-10 col-12 offset-lg-1 ani-sum   ">
          <img src="/images/ladyface.jpg" className="ladypic" alt=""/>
          <button className='d-lg-block d-none text-white p-3 px-5 rounded-4 position-absolute border border-0' style={{bottom:"150px",left:"250px",backgroundColor:"#2d2b2b"}}>Explore More</button>
          <button className='d-sm-none d-block text-white p-3 px-5 rounded-4 position-absolute border border-0' style={{bottom:"90px",left:"100px",backgroundColor:"#2d2b2b"}}>Explore More</button>
        
          </div>
        </div>
        
       <div className="col-lg-6  p-0 m-0 ">
        <div className='row'>
          {saleProducts.map((product) => (
         <Sparep product={product} />
          ))
        }
         
          </div>
       </div>
        
      </div>
      <div className="row text-center py-5">
        <div className="col m-5">
          <h2>More to Discover</h2>
          <p className="text-secondary">Our bundles were designed to conveniently package your tanning essentials while saving you money.</p>
        </div>
      </div>
      <div className="row imgsmall text-center mb-5">
       <div className="col-lg-6 px-5" >
        <div className="ani-rot "><img src="/images/disc.jpg" alt="" /></div>
        <h4 className="pt-5">Summer Collection</h4>
        <button className="btn pb-5 mb-5">Shop Now <i className="fa-solid fa-arrow-right"></i></button>
       </div>
       <div className="col-lg-6 px-5" >
        <div className="ani-rot"><img src="/images/discover.jpg" alt=""/></div>
        <h4 className="pt-5">From Our Blog</h4>
        <button className="btn pb-5 mb-5">Read More <i className="fa-solid fa-arrow-right"></i></button>
       </div>
      </div>
    </div>

 </section>

  )
}

export default Home
