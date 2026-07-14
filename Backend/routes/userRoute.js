const express=require("express")
const authMiddleware=require('../middlewares/auth.middleware')

const route=express.Router()

const userController=require("../controller/userController")
route.post("/register",userController.registerUser)

route.post('/userlogin',userController.loginUser)

route.post("/forgot-password", userController.forgotPassword);

route.post("/reset-password", userController.resetPassword);

route.post("/verify-otp", userController.verifyOtp);

route.get("/user/getme",authMiddleware.userAuth,userController.userGetMe)

route.get("/user-logout",authMiddleware.userAuth,userController.userLogout)

route.post('/user/update-information',authMiddleware.userAuth,userController.updateInfo)

route.delete('/user/delete-account',authMiddleware.userAuth,userController.deleteUser)

route.get('/user/get-all',authMiddleware.adminAuth,userController.getAllUser)


module.exports=route