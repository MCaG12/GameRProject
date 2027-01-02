import { WebSocketServer  } from "ws";
import { WebSocket } from "ws";

import type Player from "./interface/Player";
import type PlayerAction from "./interface/PlayerAction";
import { ParseMessageAbstract } from "./messages/parseMessage/parseMessage";
import handleUpdatePlayer from "./handleUpdatePlayer";
import { selectParsingFactory } from "./messages/parseMessage/selectParsingFactory";
import ExtractMessageIntext from "./messages/ExtractMessageIntent";
import LobbyHandler from "./lobby";
import { WriteJoinMessage } from "./messages/writeMessage/writeMessage";
import { c_s_CreateLobby, c_s_JoinLobby, c_s_Leave, c_s_PlayerInput, c_s_Snapshot } from "./constants/Intents";
import type Room from "./interface/Room";
import { selectWritingFactory } from "./messages/writeMessage/selectWritingFactory";
import { TICK_RATE } from "./constants/GameLogicConsts";
import handleUpdatePlayerAction from "./handleUpdatePlayerAction";

//TODO UPDATE PLAYER SO IT HAS A PLACE TO REMEMBER ITS LAST ACTION ADN THEN 
//UPDATE PLAYERS PROCESSES THAT

//const ServerPlayerConnections = new Map<WebSocket, Player>();

const ServerSocket : WebSocketServer = new WebSocketServer({ port: 8080 });
const Lobby : LobbyHandler = new LobbyHandler;

let tick = 1;
let currentPlayerId = 1;

//message format will be string
// INTENT MESSAGE
// INTENT will be used to determine which factory method to pick
// INPUT LastSeq Throttle Steer

ServerSocket.on("connection", (clientSocket) => 
{
    const JoinMessageHandler = new WriteJoinMessage;

    clientSocket.send(
        JoinMessageHandler.WriteObjectToMessage(
            currentPlayerId
        )
    )

    Lobby.ConnectionsInHallway.add(clientSocket);

    currentPlayerId++;

    clientSocket.on("message", (clientMessage) => {
        const parsedClientMessage : string = String(clientMessage);

        const MessageIntent = ExtractMessageIntext(parsedClientMessage);

        // message after the INTENT
        const ClippedMessage : string =
        parsedClientMessage.substring(
            parsedClientMessage.indexOf(" "), 
            parsedClientMessage.length
        );

        const MessageParser : ParseMessageAbstract | undefined = 
        selectParsingFactory(MessageIntent);

        switch(MessageIntent)
        {

            case c_s_JoinLobby:
            {
                const LobbyToInsert = 
                MessageParser!.ParseMessageToObject(ClippedMessage);
                Lobby.JoinLobby(LobbyToInsert, clientSocket);
                break;
            }

            case c_s_PlayerInput:
            {
                console.log("test")
                const PlayersRoom : number | undefined = 
                Lobby.RoomOfConnection.get(clientSocket)

                if(PlayersRoom === undefined) return
                
                const LobbyRoom : Room | undefined = 
                Lobby.LobbyRooms.get(PlayersRoom);

                if(!LobbyRoom) return;

                const PlayerInfo : Player | undefined = 
                LobbyRoom.RoomPlayerConnections.get(clientSocket)

                if(!PlayerInfo) return;

                const ParsedMessage : PlayerAction =
                MessageParser!.ParseMessageToObject(ClippedMessage);

                handleUpdatePlayerAction(PlayerInfo, ParsedMessage);
                
                break;
            }

            case c_s_CreateLobby: 
            {
                Lobby.OpenNewLobby(clientSocket);
                break;
            }

            case c_s_Leave:
            {
                Lobby.leave(clientSocket)
                break;
            }   

            default:
                console.log("unknown action!")
        }
      

    })

    clientSocket.on("close", () => {
        Lobby.close(clientSocket)
    })

    clientSocket.on("error", (error) => {
        console.error(error);
    })
  
})

setInterval(() => {
    tick++;

    for (const GameRoom of Lobby.LobbyRooms.values()) 
    {
        for (const Player of GameRoom.RoomPlayerConnections.keys())
        {
            const PlayerInfo = 
            GameRoom.RoomPlayerConnections.get(Player);

            if(!PlayerInfo) 
                continue;

            handleUpdatePlayer(PlayerInfo, PlayerInfo.PlayerAction);

        }
        const Intent : string = c_s_Snapshot;
        const SnapShotWrite = selectWritingFactory(Intent);
        
        if(!SnapShotWrite) 
            continue;

        const WrittenLobbySnapshot : string =
        SnapShotWrite.WriteObjectToMessage(GameRoom)

        for (const Player of GameRoom.RoomPlayerConnections.keys())
        {
            if (Player.readyState === WebSocket.OPEN) 
                Player.send(WrittenLobbySnapshot);  
        }

    }

}, 1000 / TICK_RATE);