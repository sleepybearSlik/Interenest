import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/mongodb";
import Post from "../../../../models/post";

export async function GET(req, { params }) {
  await dbConnect();
  try {
    const { userId } = await params;
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 5;
    const post = await Post.find({user:userId})
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    if (!post) {
      return NextResponse.json(
        {
          message: "Post not found",
          sucess: false,
        },
        { status: 404 }
      );
    }
    const totalPost = await Post.countDocuments({user:userId});
    const hasMore = page * limit < totalPost;
    return NextResponse.json(
      {
        message: "Post retrieved successfully",
        sucess: true,
        data: post,
        hasMore,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error: err.message,
        success: false,
      },
      { status: 500 }
    );
  }
}
