const moongose = require("mongoose");
const reviewSchema = require("./reviewSchema");

const addProductSchema = new moongose.Schema({
  productName: {
    type: String,
    required: true,
  },
  mrp: {
    type: Number,
    required: true,
  },
  sellPrice: {
    type: Number,
    required: true,
  },
  size: {
    type: String,
    required: true,
  },
  skinType: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  images: {
    type: [String],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  tags: {
    type: [String],
  },

  averageRating: {
    type: Number,
    default: 0,
  },

  totalReviews: {
    type: Number,
    default: 0,
  },

  reviews: [reviewSchema],
});

const addProductModel = moongose.model("addProduct", addProductSchema);

module.exports = addProductModel;
