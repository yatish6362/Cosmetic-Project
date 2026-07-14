const express=require('express')
const router=express.Router()
const authMiddleware=require('../middlewares/auth.middleware')

const adminController=require('../controller/adminController')

router.post('/adminlogin', adminController.adminLogin)

router.get('/adminlogout',authMiddleware.adminAuth, adminController.adminLogout)

router.get("/admin/getme", authMiddleware.adminAuth,adminController.adminGetMe);


module.exports=router