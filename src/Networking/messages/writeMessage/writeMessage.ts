import { c_s_ListLobby } from "../../constants/Intents";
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