import type Player from "./interface/Player";
import type Room from "./interface/Room";
import { WriteAvailableLobbiesMessage } from "./messages/writeMessage/writeMessage";

// TURNS OUT WE CANNOT SIMPLY ALSO USE THE BROWSER AS THE SERVER
// THE SERVER FILE MUST RUN AS ITS OWN PROCESS LIKE A BACKEND SERVER
// THUS OUR SERVER MUST HANDLE THE LOBBIES SYSTEM TOO AND THIS IS THE FILE
// RESPONSIBLE FOR THAT

export default class LobbyHandler
{
    private ConnectionsInHallway : Set<WebSocket> = new Set<WebSocket>();

    private RoomOfConnection : Map<WebSocket, number> 
    = new Map<WebSocket, number> ();

    private LobbyRooms : Map<number, Room> 
    = new Map<number, Room>  ();

    private CurrentRoomId : number = 1;

    SendLobbies()
    {
        const writer = new WriteAvailableLobbiesMessage;

        let AvailableLobbiesMessage = 
            writer.WriteObjectToMessage(this.LobbyRooms.v);

        for( const Connection of this.ConnectionsInHallway)
        {
            Connection.send(AvailableLobbiesMessage)    
        }
    }

    OpenNewLobby()  
    {
        let NewLobby : Room = 
        {
            RoomId : this.CurrentRoomId,
            RoomPlayerConnections: new Map<WebSocket, Player> () 
        }

        this.LobbyRooms.set(this.CurrentRoomId, NewLobby);

        return NewLobby;
    }

    JoinLobby( p_Lobby : Room, p_Socket : WebSocket )
    {
        const NewPlayer : Player = {} as Player; 

        this.ConnectionsInHallway.delete(p_Socket);

        p_Lobby.RoomPlayerConnections.set(p_Socket, NewPlayer);

        this.SendLobbies();
    }

}