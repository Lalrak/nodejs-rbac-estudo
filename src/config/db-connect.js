import mongoose from "mongoose";
import dotenv from "dotenv/config";

const dbConnect = async () => {
  try {
    const connect = mongoose.connect(process.env.CONNECTION_STRING);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

export default dbConnect;
