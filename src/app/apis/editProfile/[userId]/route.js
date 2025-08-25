import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/mongodb";
import User from "../../../../models/user";
import bcrypt from 'bcrypt';

export async function PUT(req, { params }){
  await dbConnect();
  try{
    const { userId } = await params;
    const body = await req.json()
    const username = body.username;

      const repeatedUsername = await User.findOne({username:username});
    if(repeatedUsername && repeatedUsername._id.toString() !== userId){
      return NextResponse.json({
        message: "Username already Exists",
        success:false
      },{status:400})
    }
    const user = await User.findById(userId)
    if(!user){
      return NextResponse.json({
        message:"User not found",
        success: false
      },{status:404})
    }
    const validpassword = await bcrypt.compare(body.currentPassword, user.password)
    if(!validpassword){
       return NextResponse.json({
        message:"Incorrent Current Password",
        success: false
      },{status:400})
    }
    const salt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(body.newPassword,salt);
    user.password=hashedpassword;
    user.username=username;
    user.email=body.email;
    user.profilePicture=body.newProfilePicture;
    await user.save()
    return NextResponse.json({
        message:"User Updated!",
        success: true,
        data: user
      },{status:200})
   
  


  }catch(err){
    return NextResponse.json({
      error: err.message,
      success: false
    },{status:500})
  }

}