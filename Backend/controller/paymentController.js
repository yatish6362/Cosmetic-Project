const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const orderModel=require('../models/orderModel')
const cartModel=require('../models/cartModel')

const createOrder = async(req,res)=>{

    try{

        const cart = await cartModel.findOne({
            user:req.user._id
        }).populate('products.product');

        if(!cart){
            return res.status(404).json({
                message:'Cart not found'
            });
        }

        const {amount,address} = req.body

        const options = {
            amount: amount * 100,
            currency:'INR',
            receipt:`receipt_${Date.now()}`
        };

        const razorpayOrder = await razorpay.orders.create(options);

        const order = await orderModel.create({

            user:req.user._id,

            products:cart.products.map(item=>({

                product:item.product._id,

                quantity:item.quantity,

            })),
            address,

            totalAmount:amount,

            razorpayOrderId: razorpayOrder.id

        });

        res.status(201).json({
            message:"Order created ",
            order,
            razorpayOrder
        });

    }

    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

const verifyPayment=async(req,res)=>{
  
    try{

        const {

            razorpay_order_id,

            razorpay_payment_id,

            razorpay_signature

        } = req.body;

        const generatedSignature =
            crypto.createHmac(

                'sha256',

                process.env.RAZORPAY_SECRET

            )

            .update(

                razorpay_order_id +
                "|" +
                razorpay_payment_id

            )

            .digest('hex');

        if(

            generatedSignature !==
            razorpay_signature

        ){

            return res.status(400).json({

                message:'Payment Failed'

            });

        }

        const order =
            await orderModel.findOne({

                razorpayOrderId:
                razorpay_order_id

            });

        order.paymentStatus = 'paid';

        order.razorpayPaymentId =
            razorpay_payment_id;

        order.razorpaySignature =
            razorpay_signature;

        await order.save();

        await cartModel.findOneAndUpdate(

            {user:order.user},

            {$set:{products:[]}}

        );

        res.status(200).json({

            success:true,

            message:'Payment Success'

        });

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }
}

module.exports={createOrder,verifyPayment}