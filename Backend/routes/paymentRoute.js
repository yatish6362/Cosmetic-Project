const express=require('express')
const paymentController=require('../controller/paymentController')
const authMiddleware=require('../middlewares/auth.middleware')
const router=express.Router()


router.post('/create-order',authMiddleware.userAuth,paymentController.createOrder)

router.post('/verify',paymentController.verifyPayment)


module.exports=router

