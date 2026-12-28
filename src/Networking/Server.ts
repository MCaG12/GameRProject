import { WebSocketServer  } from "ws";
import type { WebSocket } from "ws";

import type Player from "./interface/Player";

const ServerPlayerConnections = new Map<WebSocket, Player>();

const ServerSocket : WebSocketServer = new WebSocketServer;

ServerSocket.on("connection", (clientSocket) => 
{
    clientSocket.on("close", () => {
        ServerPlayerConnections.delete(clientSocket)
    })

    clientSocket.on("error", (error) => {
        const ClientId : number | undefined = 
            ServerPlayerConnections.get(clientSocket)?.PlayerId;

        if(ClientId) 
        {
            console.error(
                `Error has occured in the communication 
                with client ${ClientId}
                `
            )
            console.error(error);
        }

  
    })
})