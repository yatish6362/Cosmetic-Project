import { useState } from "react"

export default function Footer(){
  const [email,setEmail]=useState('')

   const storeEmail=async()=>{
    console.log(email);
    try{
     const response=await fetch(`${import.meta.env.VITE_API_URL}/api/email/insertemail`,{
        headers:{'Content-Type':'application/json'},
        method:"POST",
        body:JSON.stringify({email})
    })
    if(response.ok){
        alert('Email Sent')
        setEmail('') 
    }
    else{
        alert('Error is Sending')
    }
   }
   catch(error){
    console.log(error);
    alert('Error')
   }
    
   }
    return(
         <div className="bg-body-tertiary">
      <div className="row pt-5 ps-4 ">
        <div className="col-lg-3 pt-5">
          <h5>Company</h5>
          <p>Find a location nearest <br/>you.See <a href="#" className="colorb">Our Stores</a></p>
          <h6 className="pb-0 mb-1">+91-6239833963</h6>
          <p className=" mb-5  pb-5">yatishgarg12345@gmail.com</p>
        </div>
        <div className="col-lg-2 pt-5 pchange">
          <h5>Useful Links</h5>
          <p><a href="#">New Products</a></p>
          <p><a href="#">Best Sellers</a></p>
          <p><a href="#">Bundle & save</a></p>
          <p><a href="#">Online Gift Card</a></p>

        </div>
        <div className="col-lg-2 pt-5 pchange">
          <h5>Start a Return</h5>
          <p><a href="#">New Products</a></p>
          <p><a href="#">Best Sellers</a></p>
          <p><a href="#">Bundle & save</a></p>
          <p><a href="#">Online Gift Card</a></p>



        </div>
        <div className="col-lg-5 pt-5">
          <h2>Good emails.</h2>
          <p className="mt-3 text-body-secondary">Enter your email below to be the first to know about new collections <br/> and product launches.</p>
<div className="input-group mt-4 pe-5">
  <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type="email" className="form-control" placeholder="Enter your email address" aria-label="Recipient's username" aria-describedby="basic-addon2"/>
  <div className="input-group-append">
    <button onClick={storeEmail} className="btn bg-black text-white" type="button">Subscribe</button>
  </div>
</div>
          
        </div>
      </div>
      <div className="row align-items-center py-5">
        <div className="col-lg-4 align-items-center">
          <div className="last-icon"><p><i className="fa-regular fa-copyright"></i>  GLOWING 2026<i className="fa-brands fa-facebook"></i><i className="fa-brands fa-youtube"></i><i className="fa-brands fa-instagram"></i></p></div>
        </div>
        <div className="col-lg-4">
          <h3 className="text-center fa-2x">GLOWING</h3>
        </div>
        <div className="col-lg-4 text-end pe-5">
          <img src="/images/icon-pay.png" alt=""/>
        </div>
      </div>
    </div>
    )
}