
import { c_n_PlayerCarStateIndex, c_n_PlayerCountIndex, c_n_PlayerIdIndex } from "../constants/Intents";
import { c_n_PlayerSeqIndex, c_n_PlayerSteerIndex, c_n_PlayerThrottleIndex } from "../constants/PlayerConsts";
import type CarState from "../interface/CarState";
import type Player from "../interface/Player";
import type PlayerAction from "../interface/PlayerAction";

export abstract class ParseMessageAbstract
{
    abstract  ParseMessageToObject( 
        p_s_message : [string]
    ) : any  
}

export class ParsePlayerAction extends ParseMessageAbstract
{
    ParseMessageToObject
    (
        p_s_message : [string]
    ) : PlayerAction 
    {
        let result : PlayerAction = {} as PlayerAction;

        result.PlayerSeq = Number(p_s_message[c_n_PlayerSeqIndex]);
        
        result.PlayerAction.n_Steer    
        = Number(p_s_message[c_n_PlayerThrottleIndex])

        result.PlayerAction.n_Throttle 
        = Number(p_s_message[c_n_PlayerSteerIndex]);

        return result;
    }
}

export class ParseServerSnapshot extends ParseMessageAbstract
{
    ParseMessageToObject
    (
        p_s_message : [string]
    ) : Map<number, CarState>
    {
        let Result : Map<number, CarState> = 
        new Map<number, CarState>();
       
        const NumberPlayers : number = 
            Number(p_s_message[c_n_PlayerCountIndex]);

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
                Number(p_s_message[n_CurrentPlayerIdIndex]);

            const CurrentPlayer : CarState = 
                JSON.parse(p_s_message[n_CurrentPlayerCarStateIndex]);

            Result.set(CurrentPlayerId, CurrentPlayer);

        }
        
        return Result;
    }
}
