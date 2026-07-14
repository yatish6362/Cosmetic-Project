const addProductModel=require('../models/addProduct')
const {uploadImages,uploadImage}=require("../services/storage.service")


async function addProductController(req,res){
    try{
      req.body.tags = JSON.parse(req.body.tags);
    const newData=req.body
    if (req.files && req.files.length > 0) {
      newData.images = await uploadImages(req.files);
    }
          
    const addProduct=await addProductModel.create(newData)
    res.status(200).json({
        message:"ok",
        addProduct
    })
}
catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

async function viewProductController(req,res){
    try{
        const totalProducts=await addProductModel.find()
        res.status(200).json({
            message:"All Products Fetched",
            totalProducts
        })
    }
    catch(error){
        res.status(500).json({
            message:"Server Error"
        })
    }
}

async function viewProductDetail(req,res){
    try {
    const product = await addProductModel.findById(req.params.id).populate('reviews.user');

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function deleteProduct(req,res){
    try{
        const deletedProduct=await addProductModel.findByIdAndDelete(req.params.id)
    if(deletedProduct){
        return res.status(200).json({
            message:'Product deleted successfully'
        })
    }
    }
    catch(error){
        console.log(error);
        
    }

}

async function updateProduct(req, res) {
  if (req.body.tags) {
  req.body.tags = JSON.parse(req.body.tags);
}
  try {
    const updateData = req.body;

      if (req.files && req.files.length > 0) {
      updateData.images = await uploadImages(req.files);
    }

    const { id } = req.params;

    const updatedProduct = await addProductModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function addReviewToProduct(req,res){
try{
  const {productId,rating,review}=req.body
  let image='';

   if (req.file) {
         image= await uploadImage(req.file);
      }

if(!productId||!rating||!review){
  return res.status(400).json({
    message:"All fields are required"
  })
}

const userId=req.user._id

const product = await addProductModel.findById(productId);

if(!product){
  return res.status(400).json({
    message:"Product is not found"
  })
}
product.reviews.push({
    user: userId,
    rating,
    review,
    image
});

product.totalReviews = product.reviews.length;

const totalRating = product.reviews.reduce(
    (sum, review) => sum + review.rating,
    0
);

product.averageRating = totalRating / product.totalReviews;

await product.save();

res.status(200).json({
  message:"Review added successfully"
})
}
catch(err){
  res.status(500).json({
    message:err.message
  })
}

}

module.exports={addProductController,viewProductController,viewProductDetail,deleteProduct,updateProduct,addReviewToProduct}