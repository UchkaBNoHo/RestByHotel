import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  if (isConnected) {
    return;
  }

  try {
    const connection = await mongoose.connect(process.env.mongodb_URI);
    isConnected = true;
    console.log("MongoDb succesfully connected!");
  } catch (error) {
    console.log("Error occured: ", error);
    throw new error("Failed to connect to MongoDB");
  }
}
