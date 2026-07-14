const connectDb=require('./db/db')
const express=require('express');
const cookie=require('cookie-parser')
const cors=require('cors');

require('dotenv').config()

const app=express();
const PORT=process.env.PORT ||5000;

app.use(cors({
    origin: process.env.FRONTEND_URL, // React URL
    credentials: true
}));
app.use(express.json());
app.use(cookie());

connectDb()

const contactRoute=require('./routes/contactRoute')
app.use('/api/contact',contactRoute)

const footerRoute=require('./routes/footerRoute')
app.use('/api/email',footerRoute)

const adminRoute=require('./routes/adminRoute')
app.use('/api/admininfo',adminRoute)

const addProductRoute=require('./routes/addProductRoute')
app.use('/api/product',addProductRoute)

const addBlogRoute=require('./routes/addBlogRoute')
app.use('/api/blog',addBlogRoute)

const userRoute=require("./routes/userRoute")
app.use('/api/userinfo',userRoute)

const cartRoute=require('./routes/cartRoute')
app.use('/api/cart',cartRoute)

const wishlistRoute=require('./routes/wishlistRoute')
app.use('/api/wishlist',wishlistRoute)

const addressRoute=require('./routes/addressRoute')
app.use('/api/ua',addressRoute)

const paymentRoute=require('./routes/paymentRoute')
app.use('/api/payment',paymentRoute)

const orderRoute=require('./routes/orderRoute')
app.use('/api/orders',orderRoute)

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});

// const bcrypt=require('bcryptjs')
// const plainpassword="123"
// bcrypt.hash(plainpassword,10)
// .then((hpass)=>{
//     console.log(hpass);
    
// })
