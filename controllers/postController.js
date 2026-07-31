const Post = require("../models/Post");

// Create
exports.createPost = async(req,res)=>{

    try{

        const {title,content,author,category}=req.body;

        if(!title || !content || !author || !category){
            return res.status(400).json({
                message:"All fields are required"
            });
        }

        const post = await Post.create({
            title,
            content,
            author,
            category
        });

        res.status(201).json(post);

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }

};

// Get All
exports.getPosts = async(req,res)=>{

    try{

        const posts = await Post.find();

        res.status(200).json(posts);

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }

};

// Get One
exports.getPost = async(req,res)=>{

    try{

        const post = await Post.findById(req.params.id);

        if(!post){
            return res.status(404).json({
                message:"Post not found"
            });
        }

        res.json(post);

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }

};

// Update
exports.updatePost = async(req,res)=>{

    try{

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        if(!post){
            return res.status(404).json({
                message:"Post not found"
            });
        }

        res.json(post);

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }

};

// Delete
exports.deletePost = async(req,res)=>{

    try{

        const post = await Post.findByIdAndDelete(req.params.id);

        if(!post){
            return res.status(404).json({
                message:"Post not found"
            });
        }

        res.json({
            message:"Post deleted successfully"
        });

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }

};