const sequelize=require("../config/database");
const {DataTypes}=require("sequelize");
function checkNameLength(name){
    if(!name || name.length<=2){
        throw new Error("Name must be greater than 2 characters");
    }
}
const User=sequelize.define("User",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false,
        validate:{
            isEmail:true
        }
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false,
        validate:{
            checkPasswordLength(value){
                if(value.length<=6){
                    throw new Error("Password must be greater than 6 characters");
                }
            }
        }
    },
    role:{
        type:DataTypes.ENUM("user","admin"),
        defaultValue:"user"
    }
},{
    hooks:{
        beforeCreate:(user)=>{
            checkNameLength(user.name);
        }
    }
});
module.exports=User;