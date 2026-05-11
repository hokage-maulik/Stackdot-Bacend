
const productmodel=require("../model/productmodel")

const addproduct=async (req,res)=>{
    try{
   const data=await productmodel.create(req.body)
   return res.send(data)

    }catch(error){
        console.log(error)
    }
}

const getproduct=async (req,res)=>{
    try{
     const data=await productmodel.find({})
     return res.send(data)

    }catch(error){
        console.log(error)
    }
}

const deletproduct=async (req,res)=>{
    const id=req.params.id 
    try{
    const data=await productmodel.findByIdAndDelete(id)
    return res.send("delete data")

    }catch(error){
        console.log(error)
    }
}

module.exports={addproduct,getproduct,deletproduct}

