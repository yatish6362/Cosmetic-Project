const wishlistModel=require('../models/wishlistModel')

async function addToWishlist(req,res) {
    try{
        const userId=req.user._id
         const {productId}=req.body
    const wishlist=await wishlistModel.findOne({user:userId})
    if(!wishlist){
        const wishlist=await wishlistModel.create({
            user:userId,
            products:[{
                product:productId
            }]
        })
        return res.status(201).json({
            message:"Product added to wishlist",
        })
    }
    else{

    const itemIndex=await wishlist.products.findIndex(item=>item.product.toString()===productId)

    if(itemIndex > -1){
        return res.status(200).json({
          message:"Product already Exist in your wishlist"
        })
    }
    else{
        wishlist.products.push({
            product:productId
        })
    }
}
    await wishlist.save()
    res.status(200).json({
        message:"Product Added to wishlist",
        wishlist
    })
    }
    catch(error){
        res.status(500).json({
            message:"server error"
        })
    }
}

async function getAllWishlistItems(req,res) {
    const wishlist=await wishlistModel.findOne({
        user:req.user.id
    }).populate("products.product")

    res.status(200).json({
        message:"All items from wishlist fetched",
        wishlist
    })

}

async function deleteWishlist(req,res){
     try {
    const userId = req.user.id;
    const { productId } = req.body;

    const wishlist = await wishlistModel.findOne({ user: userId });  

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: "wishlist not found",
      });
    }

    const itemIndex = wishlist.products.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex < 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found in wishlist",
      });
    }

      wishlist.products.splice(itemIndex, 1);
    

    await wishlist.save();

    res.status(200).json({
      success: true,
      message: "Product deleted From wishlist"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports={addToWishlist,getAllWishlistItems,deleteWishlist}