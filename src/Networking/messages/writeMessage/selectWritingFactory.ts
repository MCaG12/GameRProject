import { c_s_Initialize, c_s_JoinLobby, c_s_Leave, c_s_PlayerInput, c_s_Snapshot, c_s_Welcome } from "../../constants/Intents";
import { WriteInitializeMessage, WriteJoinMessage, WriteLeaveMessage, WritePlayerInputMessage, WriteSnapShotMessage, WriteWelcomeMessage, type WriteMessageAbstract } from "./writeMessage";


export function selectWritingFactory(
    p_s_Intent : string,
) : WriteMessageAbstract | undefined
{
    let result : WriteMessageAbstract | undefined;

    switch (p_s_Intent)
    {
        case c_s_PlayerInput: 
        {
            result = new WritePlayerInputMessage;
            break;
        }

        case c_s_JoinLobby:
        {
            result = new WriteJoinMessage;
            break;
        }

        case c_s_Leave:
        {
            result = new WriteLeaveMessage;
            break;
        }

        case c_s_Welcome: 
        {
            result = new WriteWelcomeMessage;
            break
        }

        case c_s_Snapshot:
        {
            result = new WriteSnapShotMessage;
            break;
        }

        case c_s_Initialize:
        {
            result = new WriteInitializeMessage;
            break;
        }

        default:
        {
            result = undefined    
        }
    }   
    return result;
}