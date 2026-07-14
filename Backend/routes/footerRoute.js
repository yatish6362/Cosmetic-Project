const express=require('express')
const router=express.Router()

const footerController=require('../controller/footerController')

router.post('/insertemail',footerController.footerController)

router.get('/emaildetail',footerController.getEmail)

module.exports=router