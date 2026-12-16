import {User} from "../models/user.model";
import httpStatus from "http-status";
import bcrypt from "bcrypt";
import crypto from "crypto";

export const login = async (req,res) => {
    const {username,password} = req.body;
    if(!username || !password) {
        res.status(400).json("please provide details");
    }
    try {
      const user = await User.find({username});
      if(!user)
      {
        req.status(httpStatus.NOT_FOUND).json({"message":"User not found"});
      }

      if(bcrypt.compare(password, user.passsword))
      {
        let token = crypto.randomBytes(20).toString(hex);
        user.token = token;
        await user.save();
        req.status(httpStatus.OK).json({"message":"Successfully logged in"});
      }
      req.status(httpStatus.UNAUTHORIZED).json({token: token});
    } catch (e) {
        res.status(500).json({message: "something went wrong"});
    }
}