

const express=require("express")
const db=require("./config/db")
const cors=require("cors")
const categoryroute = require("./routes/categoryroutes")
const proute = require("./routes/productroute")


const app=express()
app.use(cors())
app.use(express.json())
app.use("/category",categoryroute)
app.use("/product",proute)
app.listen(8009,()=>{
    console.log("port listen on 8009")
})