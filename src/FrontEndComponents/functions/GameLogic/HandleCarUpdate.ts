import type CarAction from "../../interface/CarAction";
import type CarState from "../../interface/CarState";

const FrictionTest : number = 8.0;
const MaximumVelocity : number = 20;
const TurnRate : number = 90;


export default 
function HandleCarUpdate    
(
    p_Car : CarState, 
    p_CarAction : CarAction
)
{
    let Speed = p_Car.n_Speed;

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

    p_Car.n_FaceDegrees += p_CarAction.n_Steer * (Speed/MaximumVelocity) * TurnRate;

    const CurrentCarXPosition : number = p_Car.Position.GetX();
    const CurrentCarZPosition : number = p_Car.Position.GetZ();

    p_Car.Position.SetX
    ( 
        Math.cos
        (
            CurrentCarXPosition + 
            (
                (Math.PI * p_Car.n_FaceDegrees)/180
                * Speed
            ) 
        )
    )

    p_Car.Position.SetZ
    ( 
        Math.sin
        (
            CurrentCarZPosition + 
            (
                (Math.PI * p_Car.n_FaceDegrees)/180
                * Speed
            ) 
        )
    )

    p_Car.n_Speed = Speed

}