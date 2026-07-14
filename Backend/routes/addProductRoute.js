const express=require('express')
const authMiddleware=require('../middlewares/auth.middleware')
const addProductController=require('../controller/addProductController')
const multer=require('multer')

const upload=multer({storage:multer.memoryStorage()})

const route=express.Router()


route.post("/addProduct",upload.array("images",3),addProductController.addProductController)

route.get("/viewProducts",addProductController.viewProductController)

route.get("/product/:id",addProductController.viewProductDetail)

route.get("/deleteproduct/:id",authMiddleware.adminAuth,addProductController.deleteProduct)

route.put("/updateproduct/:id",upload.array("images",3),authMiddleware.adminAuth,addProductController.updateProduct);

route.post("/add-review-to-product",upload.single("image"),authMiddleware.userAuth,addProductController.addReviewToProduct)

module.exports=route