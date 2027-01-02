import { c_CarColorOne, c_CarColorTwo } from "../FrontEndComponents/functions/GameInitialization/colors";
import type Pixel from "../renderer/interface/Pixel";
import Vector3d from "../renderer/Vector3d";
import { c_n_InitializingGameState, c_n_MainGameState, c_n_MaxPlayers, c_n_WaitingForPlayersState } from "./constants/GameLogicConsts";
import { c_s_Initialize } from "./constants/Intents";
import type Player from "./interface/Player";
import type Room from "./interface/Room";
import { selectWritingFactory } from "./messages/writeMessage/selectWritingFactory";
import { WriteAvailableLobbiesMessage, WriteMessageAbstract } from "./messages/writeMessage/writeMessage";
import WebSocket from 'ws'

// TURNS OUT WE CANNOT SIMPLY ALSO USE THE BROWSER AS THE SERVER
// THE SERVER FILE MUST RUN AS ITS OWN PROCESS LIKE A BACKEND SERVER
// THUS OUR SERVER MUST HANDLE THE LOBBIES SYSTEM TOO AND THIS IS THE FILE
// RESPONSIBLE FOR THAT


export default class LobbyHandler
{
    ConnectionsInHallway : Set<WebSocket> = new Set<WebSocket>();

    RoomOfConnection : Map<WebSocket, number> 
    = new Map<WebSocket, number> ();

    LobbyRooms : Map<number, Room> 
    = new Map<number, Room>  ();

    private CurrentRoomId : number = 1;
    private CurrentPlayerId : number = 1;

    SendLobbies()
    {
        const writer = new WriteAvailableLobbiesMessage;
        
        let AvailableLobbiesMessage = 
            writer.WriteObjectToMessage(
                Array.from(this.LobbyRooms.values())
            );

        for( const Connection of this.ConnectionsInHallway)
        {
            Connection.send(AvailableLobbiesMessage)    
        }
    }

    OpenNewLobby( p_Socket : WebSocket )  
    {
        const CurrentRoomId = this.CurrentRoomId;
        this.CurrentRoomId++; 

        let NewLobby : Room = 
        {
            RoomGameState : c_n_WaitingForPlayersState,
            RoomId : CurrentRoomId,
            RoomPlayerConnections: new Map<WebSocket, Player> () 
        }

        this.LobbyRooms.set(CurrentRoomId, NewLobby);

        const NewPlayer: Player = 
        {
            PlayerId: this.CurrentPlayerId,
            PlayerCarState: {
                Position: new Vector3d(0,0,0),
                n_FaceDegrees: 90,
                n_Speed: 0,
                c_n_Acceleration: 0
            },
            PlayerAction: {
                PlayerSeq: 1,
                n_Throttle: 0,
                n_Steer: 0
            }
        };

        this.CurrentPlayerId++;

        this.LobbyRooms.get(CurrentRoomId)!
        .RoomPlayerConnections.set(p_Socket, NewPlayer);

        this.RoomOfConnection.set(
            p_Socket, this.LobbyRooms.get(CurrentRoomId)!.RoomId
        );

        this.SendLobbies();
    }

    JoinLobby( p_LobbyNumber : number, p_Socket : WebSocket )
    {
        const p_Lobby : Room | undefined = this.LobbyRooms.get(p_LobbyNumber)

        if(!p_Lobby || p_Lobby.RoomPlayerConnections.size >= c_n_MaxPlayers)
            return;

        const NewPlayer: Player = 
        {
            PlayerId: this.CurrentPlayerId,
            PlayerCarState: {
                Position: new Vector3d(0,0,0),
                n_FaceDegrees: 90,
                n_Speed: 0,
                c_n_Acceleration: 0
            },
            PlayerAction: {
                PlayerSeq: 1,
                n_Throttle: 0,
                n_Steer: 0
            }
        };

        this.CurrentPlayerId++;

        this.ConnectionsInHallway.delete(p_Socket);

        p_Lobby.RoomPlayerConnections.set(p_Socket, NewPlayer);

        this.RoomOfConnection.set(p_Socket, p_Lobby.RoomId);

        if(p_Lobby.RoomPlayerConnections.size == c_n_MaxPlayers)
        {
            //UPDATE STATE OF LOBBY
            p_Lobby.RoomGameState = c_n_InitializingGameState;
            this.initializeRoom(p_Lobby);
        }

        else
        {
            this.SendLobbies();
        }


    }

    leave (p_Connection : WebSocket)
    {
        const CheckConnectionsLobby 
        = this.RoomOfConnection.get(p_Connection);
        
        if(CheckConnectionsLobby)
        {
            this.LobbyRooms.get(CheckConnectionsLobby)
            ?.RoomPlayerConnections.delete(p_Connection);

            this.ConnectionsInHallway.add(p_Connection);
        }
        else
        {
            this.ConnectionsInHallway.delete(p_Connection);
        }
    }

    close (p_Connection : WebSocket)
    {
        const CheckConnectionsLobby 
        = this.RoomOfConnection.get(p_Connection);
        
        if(CheckConnectionsLobby)
        {
            this.LobbyRooms.get(CheckConnectionsLobby)
            ?.RoomPlayerConnections.delete(p_Connection);
        }
        else
        {
            this.ConnectionsInHallway.delete(p_Connection);
        }
        console.log("Player removed")
    }

    initializeRoom( p_Lobby : Room )
    {
        p_Lobby.RoomGameState = c_n_MainGameState;

        const s_Intent : string = c_s_Initialize;

        let StartingPositions : Vector3d[] = 
        [
            new Vector3d(0, 0, -5),
            new Vector3d(0, 0, 0),
        ];


        let CarColors : Pixel[] = 
        [
            c_CarColorOne, c_CarColorTwo
        ];

        const messageWriter : WriteMessageAbstract | undefined =
        selectWritingFactory(s_Intent);

        if(!messageWriter) return;

        let InitializationMessage : string = 
            messageWriter.WriteObjectToMessage(
                p_Lobby.RoomPlayerConnections.keys(),
                StartingPositions,
                CarColors
            );

        for ( const Player of p_Lobby.RoomPlayerConnections.keys())
        {
            Player.send(InitializationMessage)   
        }

        //UPDATE STATE OF LOBBY
        p_Lobby.RoomGameState = c_n_MainGameState;

    }

}