const express=require('express')
const addressController=require('../controller/addressController')
const authMiddleware=require('../middlewares/auth.middleware')

const router=express.Router()

router.post('/create-address',authMiddleware.userAuth,addressController.createAddress)

router.get('/get-addresses',authMiddleware.userAuth,addressController.getAddresses)

router.delete('/delete-address/:id',authMiddleware.userAuth,addressController.deleteAddress)

router.put('/update-address/:id',authMiddleware.userAuth,addressController.updateAddress)


module.exports=router