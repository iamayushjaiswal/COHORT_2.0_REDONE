const express=require("express")
const app=express()
app.use(express.json())
//post /notes
//req.body(title,description)
const noteModel=require("./models/notes.model")
app.post("/notes",async (req,res)=>{
    const{title,description}=req.body
    const note= await noteModel.create({
        title,description
    })
    res.status(201).json({
        message:"Note created successfully",
        note
    })
})

// get api, fetch all notes data
app.get("/notes",async (req,res)=>{
    const notes=await noteModel.find()

    res.status(200).json({
        message:"Notes fetched successfully",
        notes
    })
})
module.exports=app
