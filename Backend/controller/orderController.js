const orderModel=require('../models/orderModel')

async function getAllOrders(req,res) {
    const userId=req.user._id

    const allOrders=await orderModel.find({
        user:userId
    }).populate("products.product").populate('address')

    if(!allOrders){
        return res.status(400).json({
            message:"No orders exist"
        })
    }

    res.status(200).json({
        message:"All orders fetched",
        allOrders 
    })
}
async function getAllOrdersForAdmin(req,res) {

    const allOrders=await orderModel.find().populate("products.product").populate('address').populate('user')

    if(!allOrders){
        return res.status(400).json({
            message:"No orders exist"
        })
    }

    res.status(200).json({
        message:"All orders fetched",
        allOrders 
    })
}

async function updateDeliveryStatus(req,res) {
    const {orderId}=req.query
    

    const order=await orderModel.findById(orderId)

    if(!order){
        return res.status(400).json({
            message:"No order finded"
        })
    }
    if(order.deliveryStatus==='pending'){
        order.deliveryStatus='shipped'
        await order.save()
    }else if(order.deliveryStatus==='shipped'){
        order.deliveryStatus='completed'
        await order.save()
    }

    res.status(200).json({
        message:"Delivery status updated successfully"
    })
}
async function userCancelOrder(req,res) {
    const {orderId}=req.query
    

    const order=await orderModel.findById(orderId)

    if(!order){
        return res.status(400).json({
            message:"No order finded"
        })
    }
   order.deliveryStatus='failed'
   await order.save()

    res.status(200).json({
        message:"Delivery status updated successfully"
    })
}
module.exports={getAllOrders,getAllOrdersForAdmin,updateDeliveryStatus,userCancelOrder}