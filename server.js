require("dotenv").config();

const mongoose = require("mongoose");
const configDB = require("./config/db");
const app = require("./config/express");

async function startServer() {
  try {
    await configDB();

    // ✅ 再次确认（1=connected）
    console.log("✅ Confirm readyState =", mongoose.connection.readyState);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
      console.log(`👉 Test: http://localhost:${PORT}/api/books`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err.message);
    process.exit(1);
  }
}

startServer();