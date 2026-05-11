
const mongoose=require("mongoose")

const productSchema=mongoose.Schema({
    productname:{
        type:String
    },
    price:{
        type:String
    },
    ObjectId:{
        type:String,ref:"CategoryId"
    }


    
    
    
})

const productmodel=new mongoose.model("product",productSchema)
module.exports=productmodel