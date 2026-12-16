require("dotenv").config()
const app=require("./src/app")
const mongoose=require("mongoose")
const connectToDb=require("./src/config/db")

connectToDb()
app.listen(3000,()=>{
console.log("Server started on port 3000")
})