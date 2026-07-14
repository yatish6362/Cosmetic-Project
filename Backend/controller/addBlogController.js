const addBlogModel=require('../models/addBlogModel')
const {uploadImage}=require("../services/storage.service")

/**
 * POST /api/addBlog
 * to add a new blog
 */
async function addBlog(req,res){
      try{
    const newData=req.body
    if (req.file) {
      newData.image = await uploadImage(req.file);
    }
          
    const blog=await addBlogModel.create(newData)
    res.status(201).json({
        message:"Blog created successfully",
        blog
    })
}
catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

/**
 * GET /api/addBlog
 * fetched all blogs
 */
async function viewBlogs(req,res){
try{
    const allBlogs=await addBlogModel.find()
    
    res.status(200).json({
        message:"All Blogs fetched successfully",
        allBlogs
    })
}
catch(error){
    console.log(error);
}
}

/**
 * Get /api/deleteBlog/:id
 * to delete the particular blog
 */
async function deleteBlog(req,res){
    try{
        const deletedBlog=await addBlogModel.findByIdAndDelete(req.params.id)
    if(deletedBlog){
        return res.status(200).json({
            message:'Blog deleted successfully'
        })
    }
    }
    catch(error){
        console.log(error);
        
    }

}

/**
 * PUT /api/updateBlog/:id
 * to update the blog
 */
async function updateBlog(req, res) {
  try {
    const updateData = req.body;

      if (req.file) {
      updateData.image = await uploadImage(req.file);
    }

    const { id } = req.params;

    const updatedBlog = await addBlogModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Blog Updated Successfully",
      updatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * GET /api/blog/:id
 * to view the detail of blog
 */
async function viewBlogDetail(req,res){
    try {
    const blog = await addBlogModel.findById(req.params.id);

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports={addBlog,viewBlogs,deleteBlog,updateBlog,viewBlogDetail}