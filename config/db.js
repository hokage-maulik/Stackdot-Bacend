
const mongoose=require("mongoose")

const db=async ()=>{
    try{
     mongoose.connect("mongodb://localhost:27017/stackdottask")
     console.log('database is connected')

    }catch(error){
        console.log(error)
    }
}

db()