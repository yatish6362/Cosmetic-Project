import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { UserDataContext } from "./UserAuthProvider";
import { useContext } from 'react'

const Checkout = () => {
     const location = useLocation();
      const {total} = location.state || {};
    const {user}=useContext(UserDataContext)
    const navigate=useNavigate()
    const [addresses,setAddresses]=useState([])
    const [selectedAddress,setSelectedAddress]=useState('')

     const loadScript = () => {
  return new Promise((resolve) => {

    const script =
    document.createElement("script");

    script.src =
    "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => {
      resolve(true);
    };

    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);

  });
};
const handlePayment = async()=>{

    if (!selectedAddress) {
    alert("Please select an address");
    return;
  }

const res = await loadScript();

if(!res){

alert("Razorpay SDK failed");

return;

}

const response =
await axios.post(
"http://localhost:5000/api/payment/create-order",
{
 amount: total,
 address:selectedAddress
},{
  withCredentials:true
}
);

const {order,razorpayOrder} = response.data;

const options = {

key:
import.meta.env.VITE_RAZORPAY_KEY_ID,

amount: razorpayOrder.amount,

currency: razorpayOrder.currency,

name:"Glowing Cosmetic",

description:"Order Payment",

order_id:razorpayOrder.id,

handler:async function(response){

await axios.post(
"http://localhost:5000/api/payment/verify",
response
)
.then((res)=>{
  console.log(res.data.message);
  alert("Payment success");
  navigate('/myorders')
})
.catch((err)=>{
  console.log(err.response.message);
  alert("Payment Verified error");
})
},

prefill:{

name:user.username,

email:user.email,

contact:user.phoneNo

},

theme:{
color:"#3399cc"
}

};

const paymentObject =new window.Razorpay(options);

paymentObject.open();

}

useEffect(()=>{

axios.get(
`${import.meta.env.VITE_API_URL}/api/ua/get-addresses`,
{
withCredentials:true
}
)
.then((res)=>{
setAddresses(res.data.addresses)
})
.catch((err)=>{
    console.log(err)
})

},[])

  return (
   <div className="container my-5">
    <div className="row">
        <div className="col-lg-12 d-flex align-items-center justify-content-center my-2">
            <h3  style={{fontFamily:"cursive"}}>Select an address where we delivered</h3>
            <img src="https://sp.yimg.com/ib/th/id/OIP.kSWCj9HFsiNVZlUO8Hy8fQHaFn?pid=Api&w=148&h=148&c=7&dpr=2&rs=1" style={{height:"80px"}} alt="" />
        </div>
    </div>
     {addresses.length === 0 ? 
     ( <div className="alert alert-warning text-center">
    No address found.
    
  </div> ) 
:
 (addresses.map((address)=>(
<div
key={address._id}
className='border p-3 my-3'
>

<input
type="radio"
name="address"
value={address._id}
checked={selectedAddress===address._id}
onChange={(e)=>
setSelectedAddress(e.target.value)
}
/>

<p className='fw-semibold'>{address.name}</p>

<p>{address.phoneNo}</p>

<p>
{address.address},
{address.city},
{address.state}
</p>

<p className='fw-semibold'>{address.pincode}</p>

</div>
)))
}
<div className='d-flex justify-content-center gap-3'>
    <button
      className="btn btn-primary w-25"
      onClick={() => navigate('/manage-addresses')}
    >
      Add Address
    </button>
<button
  className="btn btn-success w-25"
  onClick={handlePayment}
>
  Proceed To Payment
</button>
</div>
   </div>
  )
}

export default Checkout