import type Vector3d from "../../renderer/Vector3d";
import type CarAction from "../interface/CarAction";
import type GlobalStates from "../interface/GlobalStates";

const c_n_Sensitivity = 0.5;

export default function handleInput(p_GlobalStates : GlobalStates, p_CarAction : CarAction )
{
    switch (p_GlobalStates.LastKeyPressed) 
    {
    //   case "d": 
    //   {
    //     const Right: Vector3d = p_GlobalStates.Camera.GetRightVector();
    //     Right.NormalizeVector();
    //     Right.MultiplyByScalar(0.1);

    //     const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Right);
    //     p_GlobalStates.Camera.SetCameraPosition(Result);
    //     break;
    //   }

    //   case "a": 
    //   {
    //     const Right: Vector3d = p_GlobalStates.Camera.GetRightVector();
    //     Right.NormalizeVector();
    //     Right.MultiplyByScalar(-0.1); 

    //     const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Right);
    //     p_GlobalStates.Camera.SetCameraPosition(Result);
    //     break;
    //   }

    //   case "w": 
    //   {
    //     const Foward: Vector3d = p_GlobalStates.Camera.GetFowardVector();
    //     Foward.NormalizeVector();
    //     Foward.MultiplyByScalar(+0.1); 

    //     const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Foward);
    //     p_GlobalStates.Camera.SetCameraPosition(Result);
    //     break;
    //   }

    //   case "s": 
    //   {
    //     const Foward: Vector3d = p_GlobalStates.Camera.GetFowardVector();
    //     Foward.NormalizeVector();
    //     Foward.MultiplyByScalar(-0.1); 

    //     const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Foward);
    //     p_GlobalStates.Camera.SetCameraPosition(Result);
    //     break;
    //   }

      // case "y":
      // {
      //   p_GlobalStates.SceneObjects[0].ObjectTransform.RotateHorizontally(-0.1)
      //   break;
      // }

      // case "u":
      // {
      //   p_GlobalStates.SceneObjects[0].ObjectTransform.RotateHorizontally(0.1)
      //   break;
      // }

      // case "h":
      // {
      //   p_GlobalStates.SceneObjects[0].ObjectTransform.RotateVertically(-0.1)
      //   break;
      // }

      // case "j":
      // {
      //   p_GlobalStates.SceneObjects[0].ObjectTransform.RotateVertically(0.1)
      //   break;
      // }

    }

    if( p_GlobalStates.LastKeyPressed == 'u')
    {
        p_CarAction.n_Throttle = +1;
    }

    if( p_GlobalStates.LastKeyPressed == 'y')
    {
        p_CarAction.n_Throttle = -1;
    }

    if( p_GlobalStates.LastKeyPressed == 'j')
    {
        p_CarAction.n_Steer = +1;
    }

    if( p_GlobalStates.LastKeyPressed == 'h')
    {
        p_CarAction.n_Steer = -1;
    }

    //calculating mouse directions
    
    //Yawin' and yawnin' here

    const n_DeltaHorizontal = p_GlobalStates.CurrentMouseDelta.CoordinateX;
    p_GlobalStates.CurrentMouseDelta.CoordinateX = 0;

    let n_NewYaw = p_GlobalStates.Camera.GetYaw();

    n_NewYaw += n_DeltaHorizontal * c_n_Sensitivity;

    p_GlobalStates.Camera.SetYaw(n_NewYaw);

    //Pitch stuff

    const n_DeltaVertical = p_GlobalStates.CurrentMouseDelta.CoordinateY;
    p_GlobalStates.CurrentMouseDelta.CoordinateY = 0;

    let n_NewPitch = p_GlobalStates.Camera.GetPitch();

    n_NewPitch -= n_DeltaVertical * c_n_Sensitivity;

    if(n_NewPitch < -45)  n_NewPitch = -45;
    if(n_NewPitch > 89) n_NewPitch = 89;

    p_GlobalStates.Camera.SetPitch(n_NewPitch);
}