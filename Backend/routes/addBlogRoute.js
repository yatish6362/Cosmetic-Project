const express=require('express')
const addBlogController=require('../controller/addBlogController')
const multer=require('multer')

const upload=multer({storage:multer.memoryStorage()})

const route=express.Router()

/**
 * POST /api/addBlog
 * to add a new blog
 */
route.post("/addBlog",upload.single("image"),addBlogController.addBlog)

/**
 * GET /api/addBlog
 * fetched all blogs
 */
route.get("/addBlog",addBlogController.viewBlogs)

/**
 * Get /api/deleteBlog/:id
 * to delete the particular blog
 */
route.get("/deleteBlog/:id",addBlogController.deleteBlog)

/**
 * PUT /api/updateBlog/:id
 * to update the blog
 */
route.put("/updateBlog/:id",upload.single("image"),addBlogController.updateBlog)

/**
 * GET /api/blog/:id
 * to view the detail of blog
 */
route.get('/blog/:id',addBlogController.viewBlogDetail)

module.exports=route