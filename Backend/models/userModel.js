const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        require:[true,"username is required"]
    },
    email:{
        type:String,
        require:[true,"Email is required"],
        unique:true
    },
    phoneNo:{
        type:Number,
        require:[true,"Phone No is required"]
    },
    password:{
        type:String,
        require:[true,"Password is required"]
    },
    resetOtp: String,
    otpExpiry: Date

})

const userModel=mongoose.model("user",userSchema)

module.exports=userModel
