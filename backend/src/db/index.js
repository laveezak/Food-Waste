import mongoose from "mongoose";
import dns from "dns";

import "../models/bid.model.js";
import "../models/city.model.js";

dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`
    );
    console.log("Connected to DB", `${connectionInstance.connection.host}`);
  } catch (error) {
    console.error("err", error);

    throw error;
  }
};

export default connectDB;
