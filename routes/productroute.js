
const express=require("express")

const { addproduct, getproduct, deletproduct }=require("../controller/productcontroller")

const proute=express.Router()
proute.post("/add",addproduct)
proute.get("/get",getproduct)
proute.delete("/delete/:id",deletproduct)

module.exports=proute