import mongoose from "mongoose";
import config from "../variable/index.js";

export const connectMongoDB = async () => {
  try {
    await mongoose.connect(`${config.database_url}`);
    console.log("MongoDB Connected!");
  } catch (error) {
    console.error("MongoDB Connection Failed!");
    throw new Error(`MongoDB Connection Failed: ${error.message}`);
  }
};

export const disconnectMongoDB = async () => {
    try {
      await mongoose.connection.close();
      console.log("MongoDB Disconnected!");
    } catch (error) {
      console.error(`Error:${error.message}`);
    }
  };
