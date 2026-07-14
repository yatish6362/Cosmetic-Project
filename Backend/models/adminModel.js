const mongoose=require('mongoose')
const adminschema=mongoose.Schema({
    username:{type:String,require:true},
    email:{type:String,require:true},
    password:{type:String,require:true},
})

const adminModel=new mongoose.model("adminlogin",adminschema)

module.exports=adminModel