import { c_s_Initialize, c_s_JoinLobby, c_s_PlayerInput, c_s_Snapshot } from "../../constants/Intents";
import { ParseInitializationAction, ParseJoinAction, ParsePlayerAction, ParseServerSnapshot, type ParseMessageAbstract } from "./parseMessage";

export function selectParsingFactory(
    p_s_Intent : string,
) : ParseMessageAbstract | undefined
{
    let result : ParseMessageAbstract | undefined;

    switch (p_s_Intent)
    {
        case c_s_PlayerInput: 
        {
            result = new ParsePlayerAction;
            break;
        }

        case c_s_Snapshot:
        {
            result = new ParseServerSnapshot;
            break;   
        }

        case c_s_JoinLobby:
        {
            result = new ParseJoinAction;
            break;
        }

        case c_s_Initialize:
        {
            result = new ParseInitializationAction;
            break;   
        }

        default:
        {
            result = undefined    
        }
    }   
    return result;
}