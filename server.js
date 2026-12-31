const express=require("express");
const sequelize=require("./config/database");
require("./models");
const userRoutes=require("./routes/userRoutes");
const postRoutes=require("./routes/postRoutes");
const commentRoutes=require("./routes/commentRoutes");
const {getUserById}=require("./controllers/userController");
const app=express();
app.use(express.json());
app.use("/users",userRoutes);
app.get("/user/:id",getUserById);
app.use("/posts",postRoutes);
app.use("/comments",commentRoutes);
const startServer=async()=>{
    try{
        await sequelize.authenticate();
        console.log("Database connected");
        await sequelize.sync({alter:true});
        console.log("Tables created");
        app.listen(3000,()=>{
            console.log("Server running on port 3000");
        });
    }catch(error){
        console.log(error);
    }
};
startServer();