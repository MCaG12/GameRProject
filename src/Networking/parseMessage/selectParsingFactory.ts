import { c_s_PlayerInput } from "../constants/Intents";
import { ParsePlayerAction, type ParseMessageAbstract } from "./parseMessage";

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
        default:
        {
            result = undefined    
        }
    }   
    return result;
}