const {Sequelize}=require("sequelize");
const sequelize=new Sequelize(
    "assignment5",
    "root",
    "rootroot",
    {
        host:"localhost",
        dialect:"mysql"
    }
);
module.exports=sequelize;