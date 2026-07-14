const mongoose=require('mongoose')
const footerSchema=mongoose.Schema({
    email:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}
})

const footerModel=new mongoose.model("footer",footerSchema)
module.exports=footerModel