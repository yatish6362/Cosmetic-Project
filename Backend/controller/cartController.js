const cartModel=require('../models/cartModel')

async function addToCart(req,res) {
    try{
        const userId=req.user._id
         const {productId}=req.body
    const cart=await cartModel.findOne({user:userId})
    if(!cart){
        const cart=await cartModel.create({
            user:userId,
            products:[{
                product:productId,
                quantity:1
            }]
        })
        return res.status(201).json({
            message:"Product added to cart",
        })
    }
    else{

    const itemIndex=await cart.products.findIndex(item=>item.product.toString()===productId)

    if(itemIndex > -1){
        cart.products[itemIndex].quantity +=1
    }
    else{
        cart.products.push({
            product:productId,
            quantity:1
        })
    }
}
    await cart.save()
    res.status(200).json({
        message:"Product Added to cart",
        cart
    })
    }
    catch(error){
        res.status(500).json({
            message:"server error"
        })
    }
}

async function getAllCartItems(req,res) {
    const cart=await cartModel.findOne({
        user:req.user.id
    }).populate("products.product")

    res.status(200).json({
        message:"All items from cart fetched",
        cart
    })

}

async function removeFromCart(req,res) {
      try {
    const userId = req.user.id;
    const { productId } = req.body;

    const cart = await cartModel.findOne({ user: userId });  

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const itemIndex = cart.products.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex < 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    if (cart.products[itemIndex].quantity > 1) {
      cart.products[itemIndex].quantity -= 1;
    } else {
      cart.products.splice(itemIndex, 1);
    }

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Cart updated successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function deleteCart(req,res){
     try {
    const userId = req.user.id;
    const { productId } = req.body;

    const cart = await cartModel.findOne({ user: userId });  

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const itemIndex = cart.products.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex < 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

      cart.products.splice(itemIndex, 1);
    

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports={addToCart,getAllCartItems,removeFromCart,deleteCart}