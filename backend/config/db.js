import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("DB Error:", err);
    // Exit the process if DB connection fails to avoid running without DB
    process.exit(1);
  }
};

export default connectDB;
