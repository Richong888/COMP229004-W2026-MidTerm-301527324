const mongoose = require("mongoose");

module.exports = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing. Check your .env file.");
  }

  // ✅ 关闭 buffering：如果没连上就立刻报错（不会等10秒）
  mongoose.set("bufferCommands", false);

  await mongoose.connect(uri);

  console.log("✅ MongoDB connected. readyState =", mongoose.connection.readyState); // 1 = connected
  return mongoose.connection;
};