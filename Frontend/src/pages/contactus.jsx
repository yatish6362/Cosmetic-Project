import React, { useState } from 'react'

export default function Contactus() {
    const[form,setform]=useState({name:"",email:"",message:""})
    
   const displaydata=async(e)=>{
      e.preventDefault() 
                console.log(form) 
                try{
     const response=await fetch(`${import.meta.env.VITE_API_URL}/api/contact/insertcontact`,{
        headers:{'Content-Type':'application/json'},
        method:"POST",
        body:JSON.stringify(form)
    })
    if(response.ok){
        alert('Message Sent')
        setform({name:'',email:'',message:''}) 
    }
    else{
        alert('Error is Sending')
    }
   }
   catch(error){
    console.log(error);
    alert('error')
   }
                
   }
   const handlechange=async(e)=>{
    const {name,value}=e.target
    setform({...form,[name]:value})
   
   }

  return (
    <section>
        <div className="container">
            <div className="row">
                <div className="col text-center">
                    <h1 className='pt-5'>Keep In Touch with Us</h1>
                    <p className='text-secondary fs-6 py-4'>We’re talking about clean beauty gift sets, of course – and we’ve got a <br /> bouquet of beauties for yourself or someone you love.</p>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-4 p-5">
                    <h4><i className="bi bi-geo-alt me-5 fs-3"></i>Address</h4>
                    <p className='text-secondary fs-6 my-3 ps-5'>3245 Abbot Kinney BLVD – <br /> PH Venice, CA 124</p>
                    <p className='text-secondary fs-6 my-3 ps-5'>76 East Houston Street <br /> New York City</p>
                    <a href="" className='ps-5 text-black fw-semibold'>Get Direction</a>
                </div>
                <div className="col-lg-4 p-5">
                    <h4><i className="bi bi-telephone-inbound me-5 fs-3"></i>Contact</h4>
                    <p className='text-secondary fs-6 my-2 ps-5'>Mobile: <span className='text-black'>068 26589 996</span></p>
                    <p className='text-secondary fs-6 my-2 ps-5'>Hotline: <span className='text-black'>1900 26886</span></p>
                    <p className='text-secondary fs-6 my-2 ps-5'>E-mail: hello@grace.com</p>
                </div>
                <div className="col-lg-4 p-5">
                    <h4><i className="bi bi-clock me-5 fs-3"></i>Hour of operation</h4>
                    <p className='fs-6 my-3 ps-5'>Mon – Fri:<span className='text-secondary ps-5'>08:30 – 20:00</span></p>
                    <p className='fs-6 my-3 ps-5'>Sat & Sun: <span className='text-secondary ps-5'>09:30 – 21:30</span></p>
                </div>
            </div>
            <div className='row'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3447.890691273036!2d74.949708775017!3d30.211667110629296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391732a43c41eed7%3A0xf1bc9286b47f5ea9!2sSoftwizz%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1779081180056!5m2!1sen!2sin" className='mx-auto w-75 m-5' height="500"  allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <form onSubmit={displaydata}>
            <div className="row">
                <div className="col-lg-12">
                    <h1 className='my-5 text-center'>Sent A Message</h1>
                </div>
                
                <div className="col-lg-6 p-0 text-lg-end pe-5">
                    <input type="text" placeholder='Name*' value={form.name} name='name'  onChange={handlechange} className='w-50 py-3 ps-3 border border-0 bg-light'/>
                </div>
                  <div className="col-lg-6 p-0 ps-lg-5 mt-lg-0 mt-3">
                    <input type="email" placeholder='Email*' value={form.email} name='email'  onChange={handlechange} className='w-50 py-3 ps-3 border border-0 bg-light'/>
                </div>
                <div className="col-lg-12 text-center">
                    <textarea placeholder='Messenger' value={form.message} name='message' onChange={handlechange} className='border border-0 bg-light my-4' rows="5" cols="94"></textarea>
                </div>
                <div className="col-lg-12 text-center">
                    <button className='mt-4 mb-5 bg-black text-white py-2 px-5' type='submit'>Submit</button>
                </div>
               
            </div>
             </form>
    </div>
    </section>
  )
}
