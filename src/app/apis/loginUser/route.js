import bcrypt from 'bcrypt';
import dbConnect from "../../../lib/mongodb";
import User from '../../../models/user';
import { NextResponse } from "next/server";

export async function POST (request){
  await dbConnect();
  try{
    const body = await request.json();
    const username = body.username;
    const password = body.password;
   
    const user = await User.findOne({ username:username})
    if(!user){
      return NextResponse.json({
        message:"User does not exist",
        success:false
      },{ status:404})
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if(!validPassword){
      return NextResponse.json({
        message:"password is incorrect",
        success:false
      },{ status:401})
    }
    return NextResponse.json({
      message:"User logged in successfully",
      success:true,
      data:user
    },{ status:200})

  }catch(err){
    return NextResponse.json({
      error: err.message,
      success:false
    },{ status:500})
  }
}