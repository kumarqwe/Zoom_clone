import { User } from "../models/user.model.js";
import bcrypt, {hash} from "bcrypt";
import crypto from "crypto";
import httpStatus from "http-status";

export const login = async (req,res) => {
    const {username,password} = req.body;
    if(!username || !password) {
        res.status(400).json("please provide details");
    }
    try {
      const user = await User.findOne({username});
      if(!user)
      {
        return res.status(httpStatus.NOT_FOUND).json({"message":"User not found"});
      }

      if(await bcrypt.compare(password, user.password))
      {
        let token = crypto.randomBytes(20).toString("hex");
        user.token = token;
        await user.save();
        return res.status(httpStatus.OK).json({"message":"Successfully logged in",token: token});
      } else {
        return res.status(httpStatus.UNAUTHORIZED).json({"message":"Invalid credentials"});
      }
    } catch (e) {
        console.error("Login Error:", e);

        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            message: "Something went wrong"
        });
    }
}



export const register = async (req,res) => {
    const {name,username,password} = req.body;
    try {
        const existingUser = await User.findOne({username});
        if(existingUser)
        {
            return res.status(httpStatus.FOUND).json({"message":"User already exits"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
        name : name,
        username: username,
        password: hashedPassword    
    })
    await newUser.save();
    res.status(httpStatus.CREATED).json({"message": "User Registered"});
    } catch(e) {
       res.json(`something went wrong ${e}`)
    }
  
}
