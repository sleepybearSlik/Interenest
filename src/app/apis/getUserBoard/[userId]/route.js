import { NextResponse } from "next/server";
import dbConnect from '../../../../lib/mongodb'
import Board from "../../../../models/board";

export async function GET (req, {params}){
  await dbConnect()
  try{
    const {userId} = await params;
    const userBoard = await Board.find({user:userId})
    if(!userBoard){
      return NextResponse.json({
        message: " no board created yet",
        sucess: true
      },{status:201})
    }
    return NextResponse.json({
      message:"Board data retrieved successfully",
      sucess:true,
      data: userBoard
    },{status:200})
  }catch(err){
    return NextResponse.json({
      error: err.message,
      sucess: false
    }, {status:500})
  }
}