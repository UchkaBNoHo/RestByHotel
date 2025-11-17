import mongoose from "mongoose";

const User = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      validator: [
        /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/,
        "Please enter a valid email address",
      ],
    },
    password: {
      type: String,
      required: true,
      min: 6,
    },
    bio: {
      type: String,
    },
    profileImg: {
      type: String,
      default: "/hotel_post3.jpg",
    },
    role: [{ type: String, default: "user" }],
    lovedHotels: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "hotel",
      },
    ],
  },
  { timestamps: true }
);

let userModel;

if (mongoose.models?.user) {
  userModel = mongoose.models.user;
} else {
  userModel = mongoose.model("user", User);
}

export default userModel;
