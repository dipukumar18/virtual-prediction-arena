import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import { setIO } from "./socket.js";
import jwt from "jsonwebtoken";
import { userRoom } from "./socket.js";

import app from "./app.js";
import connectDB from "./database/connectDB.js";
import { startGameEngine } from "./services/gameEngine.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

// HTTP Server
const server = http.createServer(app);

// Socket Server
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});
setIO(io);
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Authentication required"));

    socket.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    next(new Error("Invalid token"));
  }
});

io.on("connection", (socket) => {

  socket.join(userRoom(socket.user.id));

  console.log("🟢 User Connected :", socket.id);

  socket.on("disconnect", () => {

    console.log("🔴 User Disconnected :", socket.id);

  });

});

const startServer = async () => {

  try {

    await connectDB();

    await startGameEngine();

    server.listen(PORT, () => {

      console.log(`Server Running on Port ${PORT}`);

    });

  } catch (error) {

    console.error("Server Startup Error :", error);

    process.exit(1);

  }

};

startServer();
