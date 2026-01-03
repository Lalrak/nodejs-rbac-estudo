import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    id: { type: String },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, enum: ["admin", "manager", "user"] },
  },
  { timestamps: true }
);

let User = mongoose.model("User", userSchema);
export default User;
