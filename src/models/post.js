import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  user:{
      type:mongoose.Schema.Types.ObjectId, 
      ref: "User",
      required:false,
    },
    img:{
      type: String
    },
    desc:{
      type:String,
      required: true
    },
    title:{
      type:String,
    },
    Link:{
      type:String,
    },
    visitCounter:{
      type: Array,
      default: []
    },
    visit:{
      type:Number,
      default:0,
    },
    // board:{
    //   type:Schema.Types.ObjectId, 
    //   ref: "Board",
    //   required:true,
    // },
 
}, { timestamps: true });

export default mongoose.models.Post || mongoose.model('Post', postSchema); 