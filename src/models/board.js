import mongoose from "mongoose";

const boardSchema = new mongoose.Schema(
  {
    user: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    boardName: {
      type: String,
      required: true,
    },
    postArray: {
      type: Array,
      default: [],
      required: false,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Board || mongoose.model("Board", boardSchema);
