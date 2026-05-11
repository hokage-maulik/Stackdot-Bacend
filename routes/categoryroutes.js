
const express=require("express")

const { addcategory, getcategory, deletecategory }=require("../controller/categorycontroller")


const categoryroute=express.Router()

categoryroute.post("/add",addcategory)
categoryroute.get("/get",getcategory)
categoryroute.delete("/delete/:id",deletecategory)

module.exports=categoryroute