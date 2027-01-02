import WebSocket from "ws";         

console.log("test starting");

const socket = new WebSocket("ws://localhost:8080");
let seq = 0;

socket.on("open", () =>
{
    console.log("connected");
    socket.send("CREATE ");
    // SHUT UPsetInterval(() => socket.send(`INPUT ${++seq} 1 0`), 50);  
});

socket.on("message", (data) => console.log(String(data)));
socket.on("error", (e) => console.log("error:", e));
socket.on("close", () => console.log("disconnected"));