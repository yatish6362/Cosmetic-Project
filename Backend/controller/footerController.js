const footerModel= require('../models/footerModel')

const footerController=async(request, response)=>
{
    console.log(request.body)
    const{email}=request.body;
    if(!email){
        console.log('fill required fields');
        return response.status(400).json({'message':"Email is required"})
        
    }
    try{
        const footerdata=new footerModel(request.body)
        await footerdata.save()
        return response.status(201).json({'message':'Email sent'})
    }
    catch(error){
        console.log(error);
        return response.status(500).json({'message':'error'})        
    }
}

const getEmail=async(req,res)=>{
    try{
        const emaildata=await footerModel.find()
    return res.status(200).json({
        message:"Email Data Fetched Successfully",
        emaildata
    })
    }
    catch(error){
        res.status(500).json({
            message:"Server error"
        })
    }
}

module.exports={footerController,getEmail}