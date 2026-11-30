import mongoose from "mongoose";

const connectDB = async () => {
    try {
        let mongoUri = process.env.DB_URI;

        if (!mongoUri && process.env.NODE_ENV !== "production") {
            const { MongoMemoryServer } = await import("mongodb-memory-server");
            const mongoServer = await MongoMemoryServer.create();
            mongoUri = mongoServer.getUri();

            process.on("SIGINT", async () => {
                await mongoServer.stop();
                process.exit(0);
            });
        }

        if (!mongoUri) {
            throw new Error("DB_URI is required when NODE_ENV=production");
        }

        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 30000
        });
        console.log("DB connected successfully");
    } catch (error) {
        console.error("DB connection error:", error.message);
        throw error;
    }
};

export default connectDB;