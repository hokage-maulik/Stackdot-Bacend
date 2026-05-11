
const mongoose=require("mongoose")

const categorySchema=mongoose.Schema({
    categoryname:{
        type:String
    }
})

const categorymodel=new mongoose.model("category",categorySchema)
module.exports=categorymodel