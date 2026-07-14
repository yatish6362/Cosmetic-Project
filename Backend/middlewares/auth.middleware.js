const adminModel=require('../models/adminModel')
const userModel=require('../models/userModel')
const blacklistTokenModel=require('../models/blacklistTokenModel')
const jwt=require('jsonwebtoken')

const adminAuth = async(req, res, next) => {
    const token = req.cookies.admintoken;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    const isBlacklisted=await blacklistTokenModel.findOne({token})

    if(isBlacklisted){
        return res.status(401).json({
            message:"Token is blacklisted ,Login Again"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const admin =await adminModel.findById(decoded.id)
        req.admin = admin;
        next();
    } catch (err){
            res.status(401).json({
            message: "Invalid token"
        });
    }
};

const userAuth=async(req,res,next)=>{
    const token = req.cookies.usertoken;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    const isBlacklisted=await blacklistTokenModel.findOne({token})

    if(isBlacklisted){
        return res.status(401).json({
            message:"Token is blacklisted ,Login Again"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user =await userModel.findById(decoded.id)
        req.user = user;
        next();
    } catch (err){
            res.status(401).json({
            message: "Invalid token"
        });
    }
}

module.exports={adminAuth,userAuth}