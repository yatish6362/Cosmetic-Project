const express=require('express')
const wishlistController=require('../controller/wishlistController')
const authMiddleware=require('../middlewares/auth.middleware')

const route=express.Router()


route.post('/add-to-wishlist',authMiddleware.userAuth,wishlistController.addToWishlist)

route.get('/get-all-items-from-wishlist',authMiddleware.userAuth,wishlistController.getAllWishlistItems)

route.post('/delete-product-of-wishlist',authMiddleware.userAuth,wishlistController.deleteWishlist)

module.exports=route