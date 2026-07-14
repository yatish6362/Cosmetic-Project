const express=require('express')
const authMiddleware=require('../middlewares/auth.middleware')
const orderController=require('../controller/orderController')

const router=express.Router()

router.get('/get-all-orders',authMiddleware.userAuth,orderController.getAllOrders)

router.get('/get-all-orders-for-admin',authMiddleware.adminAuth,orderController.getAllOrdersForAdmin)

router.get('/update-delivery-status',authMiddleware.adminAuth,orderController.updateDeliveryStatus)

router.get('/cancel-order',authMiddleware.userAuth,orderController.userCancelOrder)

module.exports=router