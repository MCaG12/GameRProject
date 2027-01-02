import { c_n_FloorFriction, c_n_GameDT, c_n_MaximumVelocity, c_n_TurnRate } from "./constants/GameLogicConsts";
import type CarState from "./interface/CarState";
import type Player from "./interface/Player";
import type PlayerAction from "./interface/PlayerAction";

export default 
function handleUpdatePlayer(
    p_PlayerInfo : Player,
    p_PlayerAction : PlayerAction
) : void
{
    let CurrentPlayerAction : PlayerAction = p_PlayerAction;
    let CurrentPlayerCarState : CarState = p_PlayerInfo.PlayerCarState
    
    let Speed = CurrentPlayerCarState.n_Speed;
    
    const Rads : number  
    = (Math.PI * CurrentPlayerCarState .n_FaceDegrees) / 180;

    // Throttle related controls
    if( CurrentPlayerAction.n_Throttle == 0)
    {
        if(Speed > 0)
        {
            Speed = Math.max(0, Speed - c_n_FloorFriction);
        }
        else
        {
            Speed = Math.min(0 , Speed + c_n_FloorFriction);
        }    
    }

    //car going reverse
    if(CurrentPlayerAction.n_Throttle < 0)
    {
        Speed += CurrentPlayerAction.n_Throttle * 
                 CurrentPlayerCarState.c_n_Acceleration;  

        if( Speed < - c_n_MaximumVelocity)
        {
            Speed = -(c_n_MaximumVelocity);
        };
     
    }

    //car going foward
    if(CurrentPlayerAction.n_Throttle > 0)
    {
        Speed += 
        CurrentPlayerAction.n_Throttle * 
        CurrentPlayerCarState.c_n_Acceleration;   
        
        if( Speed > c_n_MaximumVelocity) 
        {
            Speed = (c_n_MaximumVelocity);
        }

    } 

    const DeltaX: number = Math.cos(Rads) * Speed * c_n_GameDT;
    const DeltaZ: number = Math.sin(Rads) * Speed * c_n_GameDT;

    CurrentPlayerCarState.Position.SetX( 
        CurrentPlayerCarState.Position.GetX() + DeltaX 
    );

    CurrentPlayerCarState.Position.SetZ( 
        CurrentPlayerCarState.Position.GetZ() + DeltaZ 
    );

    // Steer Related Controls
    if( CurrentPlayerAction.n_Steer < 0)
    {
        CurrentPlayerCarState.n_FaceDegrees -= c_n_TurnRate * c_n_GameDT;
    }

    if( CurrentPlayerAction.n_Steer > 0)
    {
        CurrentPlayerCarState.n_FaceDegrees += c_n_TurnRate * c_n_GameDT;
    }

    CurrentPlayerCarState.n_Speed = Speed


    

}