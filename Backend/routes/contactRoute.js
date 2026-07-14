const express=require('express')
const router=express.Router()

const contactController=require('../controller/contactController')

router.post('/insertcontact',contactController.contactController)
router.get('/contactdetail',contactController.contactdetail)

module.exports=router