const userModel=require("../models/userModel")
const otpModel=require('../models/otpModel')
const blacklistTokenModel=require('../models/blacklistTokenModel')
const emailService=require('../services/email.service')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

async function registerUser(req,res){
    const {username,email,phoneNo,password}=req.body

    if(!username || !email || !phoneNo || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    const alreadyExist=await userModel.findOne({email})

    if(alreadyExist){
        return res.status(400).json({
            message:"User Already Exist"
        })
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000);

    const hashOtp=await bcrypt.hash(String(otp),10)

    const hassPassword= await bcrypt.hash(password,10)

     // save temporary registration data
  await otpModel.findOneAndUpdate(
    { email },
    {
      username,
      email,
      phoneNo,
      password:hassPassword,
      otp:hashOtp,
      otpExpiry: Date.now() + 5 * 60 * 1000 // 5 min
    },
    { upsert: true, new: true }
  );

    await emailService.sendVerifyEmail(email,otp)

    res.status(200).json({
        message:"OTP sent to email",
    })
}

const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const record = await otpModel.findOne({ email });

  if (!record) {
    return res.status(400).json({
      message: "OTP not found basis on email"
    });
  }

  const correctOtp=await bcrypt.compare(otp,record.otp)

  if (
    !correctOtp ||
    record.otpExpiry < Date.now()
  ) {
    return res.status(400).json({
      message: "Invalid or expired OTP"
    });
  }

  const user = await userModel.create({
    username: record.username,
    email: record.email,
    phoneNo: record.phoneNo,
    password: record.password
  });

  await otpModel.deleteOne({ email });

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("usertoken", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  });

  res.status(201).json({
    message: "Email verified successfully",
    user: {
      username: user.username,
      email: user.email,
      phoneNo: user.phoneNo
    }
  });
};

async function loginUser(req,res){
    const {email,password}=req.body

    if( !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid email or pass"
        })
    }
    
    const passOkay= await bcrypt.compare(password,user.password)
    
    if(!passOkay){
        return res.status(400).json({
            message:"Invalid email or pass"
        })
    }

    const token=jwt.sign({
            id:user._id,
        },process.env.JWT_SECRET,{expiresIn:"1d"})

        res.cookie("usertoken",token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.status(201).json({
        message:"User login Successfully",
        user:{
            username:user.username,
            email:user.email,
            phoneNo:user.phoneNo
        }
    })
}

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);
  
  const hashOtp=await bcrypt.hash(String(otp),10)

  user.resetOtp = hashOtp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes

  await user.save();

  // Send OTP via email
 await emailService.sendResetPassEmail(email,otp)

  res.status(200).json({
    message: "OTP sent successfully"
  });
};

const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }
  const verifyOtp=await bcrypt.compare(otp,user.resetOtp)
  if (
    !verifyOtp ||
    user.otpExpiry < Date.now()
  ) {
    return res.status(400).json({
      message: "Invalid or expired OTP"
    });
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.password = hashedPassword;
  user.resetOtp = undefined;
  user.otpExpiry = undefined;

  await user.save();

  res.status(200).json({
    message: "Password reset successful"
  });
};

const userGetMe=(req,res)=>{
    const user=req.user
     res.status(200).json({
        message:"User details fetched",
         user
    });
}

const userLogout=async(req,res)=>{
  const token=req.cookies.usertoken
    await blacklistTokenModel.create({token})
    res.clearCookie("usertoken")

    res.status(200).json({
        message:"User Logout successfully"
    })
}

const updateInfo = async (req, res) => {
  try {
    const oldUser = req.user;
    const { user, newPassword ,oldPassword} = req.body;

    oldUser.username = user.username;
    oldUser.email = user.email;
    oldUser.phoneNo = user.phoneNo;

    if (newPassword && oldPassword) {
      const isMatch = await bcrypt.compare(oldPassword, oldUser.password);
        if(!isMatch){
          return res.status(401).json({
            message:"Password not matched"
          })
        }
        else{
          const hashedPassword = await bcrypt.hash(newPassword, 10);
          oldUser.password = hashedPassword;
        }
    }

    await oldUser.save();

    return res.status(200).json({
      message: "Information updated Successfully",
      oldUser
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.user._id;
    await userModel.findByIdAndDelete(userId);

    res.status(200).json({
      message: "User deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getAllUser=async(req,res)=>{
  const allUsers=await userModel.find()

  if(!allUsers){
    return res.status(400).json({
      message:"No user present"
    })
  }

  res.status(200).json({
    message:"All users fetched",
    allUsers
  })
}

module.exports={registerUser,loginUser,forgotPassword,resetPassword,verifyOtp,userGetMe,userLogout,updateInfo,deleteUser,getAllUser}