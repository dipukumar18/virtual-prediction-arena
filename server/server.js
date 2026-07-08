import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./database/connectDB.js";
import { startGameEngine } from "./services/gameEngine.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {

        await connectDB();

        await startGameEngine();

        app.listen(PORT, () => {
            console.log(`Server Running on Port ${PORT}`);
        });

    } catch (error) {

        console.error("Server Startup Error:", error);

        process.exit(1);

    }
};

startServer();