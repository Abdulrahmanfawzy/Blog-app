import { model, Schema, Types } from "mongoose";

const userSchema = Schema(
  {
    username: {
      type: String,
    },
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
    },
    image: {
      type: String,
      default: null,
    },
    isConfirmed: {
      type: Boolean,
      default: false
    },
    followers: [{type: Types.ObjectId , ref: "user"}],
    Bio: String,
    socialLinks: {
      facebook : String,
      youtube: String,
      twitter: String,
      insta: String,
      linkedin: String,
      github: String
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

const userModel = model("user", userSchema);
export default userModel;
