const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  username: String,
  email: String,
  phoneNo: String,
  password: String,
  otp: String,
  otpExpiry: Date
});

const otpModel= mongoose.model("Otp", otpSchema)

module.exports =otpModel;