import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Board from "../../../models/board";


export async function POST(req) {
  await dbConnect();
  try {
    const body = await req.json();
    const boardId = body.boardId;
    const postId = body.postId;
    const selectedboard = await Board.findById(boardId);
    if (selectedboard.postArray.includes(postId)) {
      // const index = selectedboard.postArray.indexOf(postId);
      // selectedboard.postArray.splice(index, 1);
       selectedboard.postArray = selectedboard.postArray.filter((post)=>post !== postId)
      await selectedboard.save();

      return NextResponse.json(
        {
          message: "Pin unsaved",
          sucess: true,
          data: selectedboard.postArray,
        },
        { status: 200 }
      );
    }
    selectedboard.postArray.push(postId);
    await selectedboard.save();
    return NextResponse.json(
      {
        message: "Pin saved",
        sucess: true,
        data: selectedboard.postArray,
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
