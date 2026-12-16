// servwer start karna.
// database connect karna
const app=require("./src/app")
const mongoose=require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb+srv://ayushjai28_db_user:wUIU7xeIVRGjPjKT@cluster0.h7danq6.mongodb.net/day-6").then(()=>{
        console.log("Connected to database")
    })
}
connectToDb()
app.listen(3000,()=>{
    console.log("App is runnning on port 3000")
})