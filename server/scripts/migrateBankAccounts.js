import "dotenv/config";
import mongoose from "mongoose";

async function migrate() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is required");
  await mongoose.connect(process.env.MONGO_URI);
  const collection = mongoose.connection.collection("bankdetails");
  const indexes = await collection.indexes();
  const legacyIndex = indexes.find((index) => index.name === "user_1" && index.unique);
  if (legacyIndex) {
    await collection.dropIndex("user_1");
    console.log("Removed legacy one-bank-per-user index.");
  } else {
    console.log("Legacy bank index was not present.");
  }
  await collection.createIndex({ user: 1, accountNumber: 1 }, { unique: true, name: "user_1_accountNumber_1" });
  console.log("Bank account migration complete.");
  await mongoose.disconnect();
}

migrate().catch(async (error) => { console.error(error.message); await mongoose.disconnect(); process.exitCode = 1; });
