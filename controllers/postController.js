const {Post,User,Comment}=require("../models");
const createPost=async(req,res)=>{
    try{
        const post=new Post({
            title:req.body.title,
            content:req.body.content,
            userId:req.body.userId
        });
        await post.save();
        res.json({message:"Post created successfully",post:post});
    }catch(error){
        res.json({message:error.message});
    }
};
const deletePost=async(req,res)=>{
    try{
        const postId=req.params.postId;
        const userId=req.body.userId;
        const post=await Post.findByPk(postId);
        if(!post){
            return res.json({message:"Post not found"});
        }
        if(post.userId!=userId){
            return res.json({message:"You are not the owner of this post"});
        }
        await post.destroy();
        res.json({message:"Post deleted successfully"});
    }catch(error){
        res.json({message:error.message});
    }
};
const getPostsDetails=async(req,res)=>{
    try{
        const posts=await Post.findAll({
            attributes:["id","title"],
            include:[
                {
                    model:User,
                    attributes:["id","name"]
                },
                {
                    model:Comment,
                    attributes:["id","content"]
                }
            ]
        });
        res.json(posts);
    }catch(error){
        res.json({message:error.message});
    }
};
const getPostsCommentCount=async(req,res)=>{
    try{
        const {fn,col}=require("sequelize");
        const posts=await Post.findAll({
            attributes:[
                "id",
                "title",
                [fn("COUNT",col("Comments.id")),"commentCount"]
            ],
            include:[
                {
                    model:Comment,
                    attributes:[],
                    required:false
                }
            ],
            group:["Post.id"]
        });
        res.json(posts);
    }catch(error){
        res.json({message:error.message});
    }
};
module.exports={
    createPost,
    deletePost,
    getPostsDetails,
    getPostsCommentCount
};