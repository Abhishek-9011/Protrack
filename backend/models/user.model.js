import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      enum: ["employee", "manager", "admin"],
      required: true,
      default: "employee",
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
