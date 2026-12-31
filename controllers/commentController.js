const {Comment,User,Post}=require("../models");
const {Op}=require("sequelize");
const createComments=async(req,res)=>{
    try{
        const comments=await Comment.bulkCreate(req.body);
        res.json({message:"Comments created successfully",comments:comments});
    }catch(error){
        res.json({message:error.message});
    }
};
const updateComment=async(req,res)=>{
    try{
        const commentId=req.params.commentId;
        const userId=req.body.userId;
        const content=req.body.content;
        const comment=await Comment.findByPk(commentId);
        if(!comment){
            return res.json({message:"Comment not found"});
        }
        if(comment.userId!=userId){
            return res.json({message:"You are not the owner of this comment"});
        }
        comment.content=content;
        await comment.save();
        res.json({message:"Comment updated successfully",comment:comment});
    }catch(error){
        res.json({message:error.message});
    }
};
const findOrCreateComment=async(req,res)=>{
    try{
        const {postId,userId,content}=req.body;
        const [comment,created]=await Comment.findOrCreate({
            where:{
                postId:postId,
                userId:userId,
                content:content
            },
            defaults:{
                postId:postId,
                userId:userId,
                content:content
            }
        });
        res.json({created:created,comment:comment});
    }catch(error){
        res.json({message:error.message});
    }
};
const searchComments=async(req,res)=>{
    try{
        const word=req.query.word;
        const result=await Comment.findAndCountAll({
            where:{
                content:{
                    [Op.like]:`%${word}%`
                }
            }
        });
        res.json({count:result.count,comments:result.rows});
    }catch(error){
        res.json({message:error.message});
    }
};
const getNewestComments=async(req,res)=>{
    try{
        const postId=req.params.postId;
        const comments=await Comment.findAll({
            where:{postId:postId},
            order:[["createdAt","DESC"]],
            limit:3
        });
        res.json(comments);
    }catch(error){
        res.json({message:error.message});
    }
};
const getCommentDetails=async(req,res)=>{
    try{
        const id=req.params.id;
        const comment=await Comment.findByPk(id,{
            include:[
                {
                    model:User
                },
                {
                    model:Post
                }
            ]
        });
        if(!comment){
            return res.json({message:"Comment not found"});
        }
        res.json(comment);
    }catch(error){
        res.json({message:error.message});
    }
};
module.exports={
    createComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getNewestComments,
    getCommentDetails
};