import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  profilePicture:{
    type:String,
    required:false,
    default: ""
  },
  bio:{
    type:String,
    required:false,
  },
 
  following: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  followers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  IsAdmin:{
    type:Boolean,
    default:false,
    select:false
  }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', userSchema);