const mongoose=require('mongoose')

const addBlogSchema=new mongoose.Schema({
    blogName:{
        type:String,
        require:true
    },
    category:{
        type:String,
        require:true
    },
    image:{
        type:String,
        require:true
    },
    submitBy:{
        type:String,
        require:true
    },
    description:{
        type:String,
        require:true
    }
},{
    timestamps:true
})

const addBlogModel=mongoose.model("addBlog",addBlogSchema)

module.exports=addBlogModel