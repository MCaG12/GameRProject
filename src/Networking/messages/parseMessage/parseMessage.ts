
import { c_n_PlayerCarStateIndex, c_n_PlayerCountIndex, c_n_PlayerIdIndex } from "../../constants/Intents";
import { c_n_PlayerSeqIndex, c_n_PlayerSteerIndex, c_n_PlayerThrottleIndex } from "../../constants/PlayerConsts";
import type CarState from "../../interface/CarState";
import type PlayerAction from "../../interface/PlayerAction";

export abstract class ParseMessageAbstract
{
    abstract  ParseMessageToObject( 
        p_s_message : string
    ) : any  
}

export class ParsePlayerAction extends ParseMessageAbstract
{
    ParseMessageToObject
    (
        p_s_message : string
    ) : PlayerAction 
    {
        const parsedMessage : string[] = p_s_message.split(" ");
        let result : PlayerAction = {} as PlayerAction;

        result.PlayerSeq = Number(parsedMessage[c_n_PlayerSeqIndex]);
        
        result.n_Steer    
        = Number(parsedMessage[c_n_PlayerThrottleIndex])

        result.n_Throttle 
        = Number(parsedMessage[c_n_PlayerSteerIndex]);

        return result;
    }
}

export class ParseServerSnapshot extends ParseMessageAbstract
{
    ParseMessageToObject
    (
        p_s_message : string
    ) : Map<number, CarState>
    {
        const parsedMessage : string[] = p_s_message.split(" ");
        let Result : Map<number, CarState> = 
        new Map<number, CarState>();
       
        const NumberPlayers : number = 
            Number(parsedMessage[c_n_PlayerCountIndex]);

        const offsetToPlayerInfosIndex = 2;

        for( let playerIndex = 0; 
             playerIndex < NumberPlayers; 
             playerIndex++
            )
        {
            const OffsetPlayerIndex = 
                offsetToPlayerInfosIndex * playerIndex;

            const n_CurrentPlayerIdIndex : number = 
                c_n_PlayerIdIndex + OffsetPlayerIndex;

            const n_CurrentPlayerCarStateIndex : number  = 
                c_n_PlayerCarStateIndex + OffsetPlayerIndex;
            
            const CurrentPlayerId : number =
                Number(parsedMessage[n_CurrentPlayerIdIndex]);

            const CurrentPlayer : CarState = 
                JSON.parse(parsedMessage[n_CurrentPlayerCarStateIndex]);

            Result.set(CurrentPlayerId, CurrentPlayer);

        }
        
        return Result;
    }
}

// export class parseServerLobbies extends ParseMessageAbstract
// {
//     ParseMessageToObject
//     (
//         p_s_message : string
//     ) : [[number, number]] //ROOMID, PLAYERS
//     {
//         const result : [[number, number]];
        
//     }
// }

export class ParseJoinAction extends ParseMessageAbstract
{
    ParseMessageToObject
    (
        p_s_message : string
    ) : number //ROOMID, PLAYERS
    {
        let result : number;

        p_s_message.trim();
        result = Number(p_s_message);

        return result; 
    }
}