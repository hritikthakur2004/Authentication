const express = require("express");
const router = express.Router();
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const user = await userModel.create({
    username,
    password,
  });
   const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token",token)
  res.status(201).json({
    message: "user registered successfully",
    user,
    
  });
});
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await userModel.findOne({
    username: username,
  });
  if (!user) {
    return res.status(401).json({
      message: " Username",
    });
  }
  const isPasswordExist = password == user.password;
  if (!isPasswordExist) {
    return res.status(401).json({
      message: "Invalid Password",
    });
  }
 
  res.status(200).json({
    message: "Login Successfull",
    user,
    
  });
});
router.get("/user",async(req,res)=>{
    const {token} = req.cookies;

    if(!token){
        res.status(401).json({
            message:"Invalid Token "
        })
    }
    try{
        const decoded =  jwt.verify(token,process.env.JWT_SECRET)
       
        const user = await userModel.findOne({
            _id : decoded.id 
        })
        res.status(201).json({
            message:"user data fetched succesfully",
            user
            
        })
    }catch(err){
        return res.status(401).json({
            message:"Invalid "
        })
}})

module.exports = router;
