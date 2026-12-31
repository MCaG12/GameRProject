import { c_n_MaxPlayers } from "./constants/GameLogicConsts";
import type Player from "./interface/Player";
import type Room from "./interface/Room";
import { WriteAvailableLobbiesMessage } from "./messages/writeMessage/writeMessage";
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
            RoomId : CurrentRoomId,
            RoomPlayerConnections: new Map<WebSocket, Player> () 
        }

        this.LobbyRooms.set(CurrentRoomId, NewLobby);


        const NewPlayer : Player = {} as Player; 

        this.LobbyRooms.get(CurrentRoomId)!
        .RoomPlayerConnections.set(p_Socket, NewPlayer);

        this.SendLobbies();
    }

    JoinLobby( p_Lobby : Room, p_Socket : WebSocket )
    {
        if(p_Lobby.RoomPlayerConnections.size < c_n_MaxPlayers)
            return;

        const NewPlayer : Player = {} as Player; 

        this.ConnectionsInHallway.delete(p_Socket);

        p_Lobby.RoomPlayerConnections.set(p_Socket, NewPlayer);

        this.SendLobbies();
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
    }

}