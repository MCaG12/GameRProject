import type Player from "./Player";
import type WebSocket from 'ws'

export default interface Room
{
    RoomId : number;
    RoomGameState : number;
    RoomPlayerConnections : Map<WebSocket, Player>;
}