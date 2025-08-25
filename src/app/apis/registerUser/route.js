import { NextResponse } from "next/server";
import User from "../../../models/user";
import dbConnect from "../../../lib/mongodb";
import bcrypt from "bcrypt";

export async function POST(request) {
  await dbConnect();
  try{
    const body = await request.json();
    const existingUser = await User.findOne({ $or: [{ email: body.email }, { username: body.username }]})
    if(existingUser){
      return NextResponse.json({
        message:"User already exists",
        success:false
      }, {status:400})
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(body.password, salt);
    const userData =  new User({
      username: body.username,
      email: body.email,
      password: hashedPassword,
      profilePicture: "",
    })
    const user = await userData.save();
    return NextResponse.json({
      message:"User created successfully",
      success:true,
      data: user
    }, {status:200})


  }catch(err){
    return NextResponse.json({
      error:err.message,
      success:false
    }, {status:500})
  }

}