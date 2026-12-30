import express from "express";
import {createServer} from "node:http";
import userRouter from "./src/routes/users.routes.js";
import { connectToSocket } from "./src/controllers/socketManager.js";
import {Server} from "socket.io";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

const server = createServer(app);

const io =connectToSocket(server);

app.get("/", (req,res)=> {
    res.send("done");
})

app.set("port", (process.env.PORT || 8080))
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRouter);
const start = async () => {
app.set("Mongose_User")
 const connectionDb = await mongoose.connect("mongodb+srv://savarapuprasanthkumar2002_db_user:4eyrxmaEB85zKhnS@mernstack.iayfcgn.mongodb.net/zoom?retryWrites=true&w=majority&appName=Mernstack");
 console.log(`mongodb connected host: ${connectionDb.connection.host}`);
server.listen(app.get("port"), () => {
console.log(`app listen on 8080 `)});

}

start()