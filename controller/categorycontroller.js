
const categorymodel=require("../model/cataegorymodel")


const addcategory=async (req,res)=>{
    try{
     const data=await categorymodel.create(req.body)
     return res.send(data)

    }catch(error){
        console.log(error)
    }
}

const getcategory=async (req,res)=>{
    try{
       const data=await categorymodel.find({})
       return res.send(data)

    }catch(error){
        console.log(error)
    }
}

const deletecategory=async (req,res)=>{
    const id=req.params.id
    try{
     const data=await categorymodel.findByIdAndDelete(id)
     return res.send("delete category")
    }catch(error){
        console.log(error)
    }
}

module.exports={addcategory,getcategory,deletecategory}