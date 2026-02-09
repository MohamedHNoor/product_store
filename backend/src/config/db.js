import mongoos from "mongoose";

export async function ConnectDB() {
  try {
    await mongoos.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("Error connecting to mongoDB", error);
    process.exit(1);
  }
}
