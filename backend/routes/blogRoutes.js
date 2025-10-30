const express = require('express');
const router = express.Router();
const Blog = require('../models/Blogs.js');



// get methods

router.get('/',async (req,res) =>{
    try{
        const blog =await Blog.find().sort({ date:-1});
        res.status(200).json(blog);
    }catch (err){
        res.status(500).json({message:"error fetching Blogs"});
    }
})

// get id methods

router.get('/:id', async (req,res)=>{
    const blog = await Blog.findById(req.params.id);
    res.status(200).json(blog);
});

// post methods

router.post('/' , async (req,res)=>{
    try{
        const{ title, category, author, content, description, imagel} =req.body;
        if(!title || !author || !category || !content || !description || !imagel){
            return res.status(400).json({message: 'All filds are required'})
        }
        const newBlog = new Blog({title,category,content,author,description,imagel})
        const saved = await newBlog.save();
        res.status(201).json(saved)
    }catch (err) {
        res.status(500).json({message: "error created Blog", err: err.message})
    }
})

module.exports= router;