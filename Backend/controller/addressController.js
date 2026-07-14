const addressModel=require('../models/addressModel')

async function createAddress(req,res) {
    const userId = req.user._id
    const {name,phoneNo,pincode,address,city,state,addressType}=req.body
    if(!name || !phoneNo || !pincode || !address || !city || !state || !addressType){
        return res.status(400).json({ message: "All fields are required" })
    }
    try {
        const newAddress=await addressModel.create({
            user: userId,
            name,
            phoneNo,
            pincode,
            address,
            city,
            state,
            addressType
        })
        res.status(201).json({
            message: "Address created successfully",
            address: newAddress
        })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

async function getAddresses(req,res) {
    const userId = req.user._id
    try {
        const addresses=await addressModel.find({ user: userId })
        res.status(200).json({
            message: "Addresses fetched successfully",
            addresses
        })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

async function deleteAddress(req, res) {
    const userId = req.user._id
    const addressId = req.params.id
    try {
        const address = await addressModel.findOneAndDelete({ _id: addressId, user: userId })
        if (!address) {
            return res.status(404).json({ message: "Address not found" })
        }
        res.status(200).json({ message: "Address deleted successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

async function updateAddress(req, res) {
    const userId = req.user._id
    const addressId = req.params.id
    const { name, phoneNo, pincode, address, city, state, addressType } = req.body
    if (!name || !phoneNo || !pincode || !address || !city || !state || !addressType) {
        return res.status(400).json({ message: "All fields are required" })
    }

    try {
        const updatedAddress = await addressModel.findOneAndUpdate(
            { _id: addressId, user: userId },
            { name, phoneNo, pincode, address, city, state, addressType },
            { new: true }
        )
        if (!updatedAddress) {
            return res.status(404).json({ message: "Address not found" })
        }
        res.status(200).json({
            message: "Address updated successfully",
            address: updatedAddress
        })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

module.exports={createAddress, getAddresses, deleteAddress, updateAddress}