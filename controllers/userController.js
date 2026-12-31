const {User}=require("../models");
const signup=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body;
        const oldUser=await User.findOne({
            where:{email:email}
        });
        if(oldUser){
            return res.json({message:"Email already exists"});
        }
        const user=User.build({
            name:name,
            email:email,
            password:password,
            role:role
        });
        await user.save();
        res.json({message:"User created successfully",user:user});
    }catch(error){
        res.json({message:error.message});
    }
};
const createOrUpdateUser=async(req,res)=>{
    try{
        const id=req.params.id;
        const user=await User.findByPk(id);
        if(user){
            await user.update(req.body,{validate:false});
            res.json({message:"User updated successfully",user:user});
        }else{
            const newUser=await User.create({
                id:id,
                name:req.body.name,
                email:req.body.email,
                password:req.body.password,
                role:req.body.role
            },{validate:false});
            res.json({message:"User created successfully",user:newUser});
        }
    }catch(error){
        res.json({message:error.message});
    }
};
const getUserByEmail=async(req,res)=>{
    try{
        const email=req.query.email;
        const user=await User.findOne({
            where:{email:email}
        });
        if(!user){
            return res.json({message:"User not found"});
        }
        res.json(user);
    }catch(error){
        res.json({message:error.message});
    }
};
const getUserById=async(req,res)=>{
    try{
        const id=req.params.id;
        const user=await User.findByPk(id,{
            attributes:{exclude:["role"]}
        });
        if(!user){
            return res.json({message:"User not found"});
        }
        res.json(user);
    }catch(error){
        res.json({message:error.message});
    }
};
module.exports={
    signup,
    createOrUpdateUser,
    getUserByEmail,
    getUserById
};