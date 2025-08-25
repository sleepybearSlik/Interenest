import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Board from "../../../models/board";

export async function POST(req){
  await dbConnect();
  try{
    const body = await req.json();
    const board = new Board ({
      boardName: body.boardName,
      user: body.userId
    })
    await board.save()
    return NextResponse.json({
      message:"Board created sucessfully",
      success:true,
      data: board
    },{status:200})
  }catch(err){
    return NextResponse.json({
      error: err.message,
      success: false,
    },{status:500})
  }
}