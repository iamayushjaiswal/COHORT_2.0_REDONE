const express=require("express")
const app=express()
app.use(express.json())
const notes=[]
app.post("/notes",(req,res)=>{
    console.log(req.body  )
    notes.push(req.body)
    res.send("Post created")
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})