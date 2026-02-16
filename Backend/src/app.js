const express=require('express');
const multer=require('multer');
const uploadFile=require('./services/storage.service');
const postModel=require("./models/post.mode");
const app=express();
const cors=require("cors");
app.use(cors());//middlewares
app.use(express.json()); /*middleware so that express can understand json data this is for raw data */
const upload =multer({
    storage:multer.memoryStorage()
})/*this middleware is used for form type data or file data */

app.post('/create-post',upload.single("image"),async (req,res)=>{
    const result =await uploadFile(req.file.buffer);
    const post = await postModel.create({
        image:result.url,
        caption:req.body.caption
    })
    return res.status(201).json({
        message:"Post created successfully",
        post
    })
})

app.get("/posts",async(req,res)=>{
     const posts=await postModel.find()

     return res.status(200).json({
        message:"Posts fetched succesfully",
        posts
     })
})


module.exports=app;