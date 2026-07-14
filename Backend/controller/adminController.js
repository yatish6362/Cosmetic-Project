const adminModel=require('../models/adminModel')
const blacklistTokenModel=require('../models/blacklistTokenModel')
const jwt=require('jsonwebtoken')
const bcrypt=require("bcryptjs")

const adminLogin=async(req, res)=>{
    const {username,password}=req.body
    if(!username ||!password){
        return res.status(400).json({
            message:"Username and Password are required"
        })
    }
    const user=await adminModel.findOne({username})
    if(!user){
        return res.status(401).json({
            message:"Invalid Username"
        })
    }
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.status(401).json({
            message:"Invalid Password"
        })
    }
    const token=jwt.sign({
            id:user._id,
        },process.env.JWT_SECRET,{expiresIn:"1d"})

        res.cookie("admintoken",token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.status(200).json({
        message:"Admin Login Successfull",
        user:{
                id:user._id,
                username:user.username,
                email:user.email
            }
    })

}

const adminLogout=async(req,res)=>{
    const token=req.cookies.admintoken
    await blacklistTokenModel.create({token})
    res.clearCookie("admintoken")

    res.status(200).json({
        message:"Admin Logout successfully"
    })
}

const adminGetMe=(req,res)=>{
    const user=req.admin
     res.status(200).json({
        message:"Admin details fetched",
         user:{
                id:user._id,
                username:user.username,
                email:user.email
            }
    });
}


module.exports={adminLogin,adminLogout,adminGetMe}