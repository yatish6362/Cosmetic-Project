const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },

    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'addProduct'
            },

            quantity: Number
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    deliveryStatus: {
        type: String,
        enum: ['pending','shipped', 'completed', 'failed'],
        default: 'pending'
    },
    address:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'address'
    },
    razorpayOrderId: String,

    razorpayPaymentId: String,

    razorpaySignature: String

}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);