
import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import User from '../../../models/user';
import Board from "../../../models/board";

export async function POST(req){
  await dbConnect();

  try{
    const body = await req.json();
    const userId = body.userId;
    const boardId = body.boardId;
    const targetedBoard = await Board.findById(boardId)
    const user = await User.findById(userId)
    if(!user){
      return NextResponse.json({
        message: "user not found",
        success:false
      },{status:404})
    }
    if(targetedBoard.user.includes(userId)){
      return NextResponse.json({
        message:"user already exists",
        success:false
      },{status:509})
    }
    await targetedBoard.user.push(user._id)
    await targetedBoard.save();
    await targetedBoard.populate("user", "username profilePicture")
    return NextResponse.json({
      message:"Friend Invited Successfully",
      success:true
    },{status:200})
  }catch(err){
    return NextResponse.json({
      message: err.message,
      success: false
    },{status:500})
  }

}