import type Pixel from "../../../renderer/interface/Pixel";
import type Vector3d from "../../../renderer/Vector3d";
import { c_n_MaxPlayers } from "../../constants/GameLogicConsts";
import { c_s_CreateLobby, c_s_Initialize, c_s_JoinLobby, c_s_Leave, c_s_ListLobby, c_s_PlayerInput, c_s_Snapshot, c_s_Welcome } from "../../constants/Intents";
import type Player from "../../interface/Player";
import type PlayerAction from "../../interface/PlayerAction";
import type Room from "../../interface/Room";

const emptySpace = " ";


export abstract class WriteMessageAbstract
{
    abstract WriteObjectToMessage(
        p_ObjectOne : any,
        p_ObjectTwo ?: any,
        p_ObjectThree ?: any
    ) : string
}

export class WriteAvailableLobbiesMessage extends WriteMessageAbstract
{

    WriteObjectToMessage(
        p_Object : Room[]
    ) : string
    {
        let result : string = "";
        
        result += c_s_ListLobby;
        result += emptySpace;
        
        for( const room of p_Object)
        {
            result += String(room.RoomId);
            result += emptySpace;
            result += String(room.RoomPlayerConnections);
            result += emptySpace;
        }

        return result
    }
}

export class WriteWelcomeMessage extends WriteMessageAbstract
{

    WriteObjectToMessage(
        p_PlayerId : number
    ) : string
    {
        let result : string = "";

        result += c_s_Welcome;
        result += emptySpace;

        result += String(p_PlayerId);

        return result;
    }
}

export class WriteJoinMessage extends WriteMessageAbstract
{

    WriteObjectToMessage(
        p_RoomId : number
    ) : string
    {
        let result : string = "";

        result += c_s_JoinLobby;
        result += emptySpace;

        result += String(p_RoomId);

        return result;
    }
}

export class WriteLeaveMessage extends WriteMessageAbstract
{
    WriteObjectToMessage(
        
    ) : string
    {
        let result : string = "";

        result += c_s_Leave;
        result += emptySpace;

        return result;
    }
}

export class WritePlayerInputMessage extends WriteMessageAbstract
{
    WriteObjectToMessage(
        p_PlayerAction : PlayerAction
    ) : string
    {
        let result : string = "";

        result += c_s_PlayerInput;
        result += emptySpace;

        result += p_PlayerAction.PlayerSeq;
        result += emptySpace;

        result += p_PlayerAction.n_Throttle;
        result += emptySpace;

        result += p_PlayerAction.n_Steer;

        return result;
    }
}

export class WriteSnapShotMessage extends WriteMessageAbstract
{
    WriteObjectToMessage(
        p_Room : Room
    ) : string
    {
        let result : string = "";

        result += c_s_Snapshot;
        result += emptySpace;   

        for( const Player of p_Room.RoomPlayerConnections.values() )
        {
            result += String(Player.PlayerId)
            result += emptySpace;   

            result += JSON.stringify(Player.PlayerCarState);
            result += emptySpace; 
        }

        return result;
    }
}

export class WriteCreateMessage extends WriteMessageAbstract
{
    WriteObjectToMessage(
            
        ) : string
    {
        let result : string = "";

        result += c_s_CreateLobby;
        result += emptySpace;

        return result;
    }
}

export class WriteInitializeMessage extends WriteMessageAbstract
{
    WriteObjectToMessage(
            p_Players :Player[],
            p_CarStartingPositions : Vector3d[],
            p_CarColors : Pixel[]
        ) : string
    {
        let result : string = "";

        result += c_s_Initialize;
        result += emptySpace;

        result += String(c_n_MaxPlayers);
        result += emptySpace;

        for ( const Player of p_Players )
        {
            const randomIndex : number = 
                Math.floor(Math.random() * p_CarColors.length);

            const currentPickedPlayerColor : Pixel = 
                p_CarColors[randomIndex];
            
            const currentPickedPlayerPosition : Vector3d =
                p_CarStartingPositions[randomIndex];

            p_CarColors = 
            p_CarColors.filter( 
                (currentPixelColor : Pixel) => 
                    { return currentPixelColor != currentPickedPlayerColor } 
            );

            p_CarStartingPositions = 
            p_CarStartingPositions.filter( 
                (currentPickedPosition : Vector3d) => 
                    { return currentPickedPlayerPosition != 
                        currentPickedPosition } 
            );

            result += String(Player.PlayerId);
            result += emptySpace;

            result += String(currentPickedPlayerPosition.GetX());
            result += emptySpace;

            result += String(currentPickedPlayerPosition.GetY());
            result += emptySpace;

            result += String(currentPickedPlayerPosition.GetZ());
            result += emptySpace;

            result += String(currentPickedPlayerColor.Red);
            result += emptySpace;

            result += String(currentPickedPlayerColor.Green);
            result += emptySpace;

            result += String(currentPickedPlayerColor.Blue);
            result += emptySpace;
        }


        return result;
    }
}