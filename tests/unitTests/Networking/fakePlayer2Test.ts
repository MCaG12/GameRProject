import WebSocket from "ws";         
import { c_s_JoinLobby } from "../../../src/Networking/constants/Intents"

console.log("test 2 starting");

const socket = new WebSocket("ws://localhost:8080");
let seq = 0;

socket.on("open", () =>
{
    console.log("connected");
    socket.send(`${c_s_JoinLobby} 1 `);
    //setInterval(() => socket.send(`INPUT ${++seq} 1 0`), 50);  
});

socket.on("message", (data) => console.log(String(data)));
socket.on("error", (e) => console.log("error:", e));
socket.on("close", () => console.log("disconnected"));