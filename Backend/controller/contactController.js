
const contactModel= require('../models/contactModel')

const contactController=async(request, response)=>
{
    console.log(request.body)
    const{name,email,message}=request.body;
    if(!name||!email){
        console.log('fill required fields');
        return response.status(400).json({'message':"All fields are required"})
        
    }
    try{
        const contactdata=new contactModel(request.body)
        await contactdata.save()
        return response.status(201).json({'message':'Message sent'})
    }
    catch(error){
        console.log(error);
        return response.status(500).json({'message':'error'})        
    }
}

const contactdetail=async(req,res)=>{
    try{
        const users=await contactModel.find()
        res.status(200).json({
            message:"All users Details Fetched",
            users
        })
    }
    catch(error){
        res.status(500).json({
            message:"Server Error"
        })
    }
}

module.exports={contactController,contactdetail}