import mongoose from "mongoose";

const connectDB = async () => {
  const dbURL = process.env.MONGO_URI;
  if (!dbURL) {
    console.error(`MONGODB_URI is not defined in environment variables.`);
    process.exit(1);
  }
  try {
    await mongoose.connect(dbURL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
