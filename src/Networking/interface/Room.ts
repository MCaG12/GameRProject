import type Player from "./Player";

export default interface Room
{
    RoomId : number;
    RoomPlayerConnections : Map<WebSocket, Player>;
}