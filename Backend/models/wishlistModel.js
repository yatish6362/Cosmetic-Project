const mongoose=require('mongoose')

const wishlistSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        require:true
    },
    products:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"addProduct"
            }
        }
    ]
})

const wishlistModel=mongoose.model("wishlist",wishlistSchema)

module.exports=wishlistModel