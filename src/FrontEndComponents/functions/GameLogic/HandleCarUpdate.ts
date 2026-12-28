import type CarAction from "../../interface/CarAction";
import type CarState from "../../../Networking/interface/CarState";

const FrictionTest : number = 8.0;
const MaximumVelocity : number = 20;
const TurnRate : number = 200;

export default 
function HandleCarUpdate    
(
    p_Car : CarState, 
    p_CarAction : CarAction,
    p_GameDt : number
)
{
    let Speed = p_Car.n_Speed;
    const Rads : number  = (Math.PI * p_Car.n_FaceDegrees) / 180;

    // Throttle related controls
    if( p_CarAction.n_Throttle == 0)
    {
        if(Speed > 0)
        {
            Speed = Math.max(0, Speed - FrictionTest);
        }
        else
        {
            Speed = Math.min(0 , Speed + FrictionTest);
        }    
    }

    //car going reverse
    if(p_CarAction.n_Throttle < 0)
    {
        console.log("car is going in reverse TEST LOG")
        Speed += p_CarAction.n_Throttle * p_Car.c_n_Acceleration;  
        if( Speed < -MaximumVelocity)
        {
            Speed = -(MaximumVelocity);
        };
     
    }

    //car going foward
    if(p_CarAction.n_Throttle > 0)
    {
        console.log("car is going in FOWARD TEST LOG")
        Speed += 
        p_CarAction.n_Throttle * p_Car.c_n_Acceleration;   
        if( Speed > MaximumVelocity) 
        {
            Speed = (MaximumVelocity);
        }
    } 

    const DeltaX: number = Math.cos(Rads) * Speed * p_GameDt;
    const DeltaZ: number = Math.sin(Rads) * Speed * p_GameDt;

    p_Car.Position.SetX( p_Car.Position.GetX() + DeltaX );
    p_Car.Position.SetZ( p_Car.Position.GetZ() + DeltaZ );

    // Steer Related Controls
    if( p_CarAction.n_Steer < 0)
    {
        p_Car.n_FaceDegrees -= TurnRate * p_GameDt;
    }

    if( p_CarAction.n_Steer > 0)
    {
        p_Car.n_FaceDegrees += TurnRate * p_GameDt;
    }

    p_Car.n_Speed = Speed

}