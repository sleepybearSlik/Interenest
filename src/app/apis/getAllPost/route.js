import { NextResponse } from "next/server";
import Post from "../../../models/post";
import dbConnect from "../../../lib/mongodb";

export async function GET (req){
  await dbConnect();
  try{
     const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 5;
  const posts = await Post.find().limit(limit).skip((page-1)*limit).sort({createdAt:-1});
  if(!posts){
    return NextResponse.json({
      message:"There are no posts yet",
      success: false
    },{status:400})
  }
  const totalposts = await Post.countDocuments();
  const hasMore = page * limit < totalposts
  return NextResponse.json({
    message:"Post Retrieved Sucessfully",
    success:true,
    data: hasMore,posts
  },{status:200})

  }catch(err){
    return NextResponse.json({
      error:err.message,
      success: false
    },{status:500})
  }
 
}