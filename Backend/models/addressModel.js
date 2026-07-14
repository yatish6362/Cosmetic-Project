const mongoose=require('mongoose')

const addressSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        require:true
    },
    name:{
        type:String,
        require:true,
    },
    phoneNo:{
        type:Number,
        require:true
    },
    pincode:{
        type:Number,
        require:true
    },
    address:{
        type:String,
        require:true
    },
    city:{
       type:String,
       require:true
    },
    state:{
        type:String,
        require:true
    },
    addressType:{
        type:String,
        enum:['HOME','WORK'],
        require:true
    }
})

const addressModel=mongoose.model('address',addressSchema)

module.exports=addressModel