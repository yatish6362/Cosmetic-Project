const express=require('express')
const cartController=require('../controller/cartController')
const authMiddleware=require('../middlewares/auth.middleware')

const route=express.Router()


route.post('/add-to-cart',authMiddleware.userAuth,cartController.addToCart)

route.get('/get-all-items',authMiddleware.userAuth,cartController.getAllCartItems)

route.post("/remove",authMiddleware.userAuth,cartController.removeFromCart);

route.post('/delete-product',authMiddleware.userAuth,cartController.deleteCart)

module.exports=route