const express=require("express");
const router=express.Router();
const {signup,createOrUpdateUser,getUserByEmail}=require("../controllers/userController");
router.post("/signup",signup);
router.put("/:id",createOrUpdateUser);
router.get("/by-email",getUserByEmail);
module.exports=router;