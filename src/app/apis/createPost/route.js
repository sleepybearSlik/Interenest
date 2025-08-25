import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Post from "../../../models/post";

export async function POST (req){
  await dbConnect();
  try{
    const body = await req.json();
    const post = new Post({
      title: body.title,
      desc: body.desc,
      link: body.Link,
      img: body.img,
      user: body.userId,
    })
    await post.save();
    return NextResponse.json({
      message:"Post created Successfully",
      success: true,
      data: post
    }, {status:200})

  }catch(err){
    return NextResponse.json({
      error: err.message,
      success: false
    },{status:500})
  }

}