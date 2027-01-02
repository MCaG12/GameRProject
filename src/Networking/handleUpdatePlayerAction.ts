import { c_n_PlayerSteerLeft, c_n_PlayerSteerRight, c_n_PlayerThrottleFoward, c_n_PlayerThrottleReverse, c_n_PlayerThrottleStopped } from "./constants/GameLogicConsts";
import type Player from "./interface/Player";
import type PlayerAction from "./interface/PlayerAction";



export default 
function handleUpdatePlayer(
    p_PlayerInfo : Player,
    p_PlayerAction : PlayerAction
) : void
{

    switch(p_PlayerAction.PlayerAction.n_Throttle)
    {

        case c_n_PlayerThrottleFoward:
        {
            p_PlayerAction.PlayerAction.n_Throttle = 1;
            break;
        }

        case c_n_PlayerThrottleStopped:
        {
            p_PlayerAction.PlayerAction.n_Throttle = 0;
            break;
        }

        case c_n_PlayerThrottleReverse:
        {
            p_PlayerAction.PlayerAction.n_Throttle = -1;
            break;
        }

        default: 
            break;
    }

    switch(p_PlayerAction.PlayerAction.n_Steer)
    {

        case c_n_PlayerSteerLeft:
        {
            p_PlayerAction.PlayerAction.n_Throttle += 1;
            break;
        }

        case c_n_PlayerSteerRight:
        {
            p_PlayerAction.PlayerAction.n_Throttle -= 1;
            break;
        }

        default: 
            break;

    }

}