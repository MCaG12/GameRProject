import { c_s_JoinLobby, c_s_Leave, c_s_ListLobby, c_s_PlayerInput, c_s_Snapshot, c_s_Welcome } from "../../constants/Intents";
import type PlayerAction from "../../interface/PlayerAction";
import type Room from "../../interface/Room";

const emptySpace = " ";


export abstract class WriteMessageAbstract
{
    abstract WriteObjectToMessage(
        p_Object : any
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

        result += p_PlayerAction.PlayerAction.n_Throttle;
        result += emptySpace;

        result += p_PlayerAction.PlayerAction.n_Steer;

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