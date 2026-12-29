import { WebSocketServer  } from "ws";
import type { WebSocket } from "ws";

import type Player from "./interface/Player";
import type PlayerAction from "./interface/PlayerAction";
import { ParseMessageAbstract, ParsePlayerAction } from "./parseMessage/parseMessage";
import handleUpdatePlayer from "./handleUpdatePlayer";
import { selectParsingFactory } from "./parseMessage/selectParsingFactory";

const ServerPlayerConnections = new Map<WebSocket, Player>();

const ServerSocket : WebSocketServer = new WebSocketServer;

let currentPlayerId = 1;

//message format will be string
// INTENT MESSAGE
// INTENT will be used to determine which factory method to pick
// INPUT LastSeq Throttle Steer

ServerSocket.on("connection", (clientSocket) => 
{
    clientSocket.send(`welcome ${currentPlayerId}`)
    currentPlayerId++;

    clientSocket.on("message", (clientMessage) => {
        const parsedClientMessage : string = String(clientMessage);

        const EndOfIntentIndex : number =
        parsedClientMessage.indexOf(" ");

        const MessageIntent : string = 
        parsedClientMessage.substring(0, EndOfIntentIndex);
        
        // message after the INTENT
        const ClippedMessage : string =
        parsedClientMessage.substring(
            EndOfIntentIndex, parsedClientMessage.length
        );

        const MessageParse : ParseMessageAbstract | undefined = 
        selectParsingFactory(MessageIntent);

        if(MessageParse != undefined)
        {
            const ParsedMessage : PlayerAction =
            MessageParse.ParseMessageToObject(ClippedMessage);

            const PlayerInfo : Player | undefined = 
            ServerPlayerConnections.get(clientSocket);

            if(PlayerInfo) 
            {
                handleUpdatePlayer(PlayerInfo, ParsedMessage);
            }
        }

    })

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