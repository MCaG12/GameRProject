import type Vector3d from "../../renderer/Vector3d";
import type GlobalStates from "../interface/GlobalStates";

export default function handleInput(p_GlobalStates : GlobalStates)
{
    switch (p_GlobalStates.LastKeyPressed) 
    {
      case "d": 
      {
        const Right: Vector3d = p_GlobalStates.Camera.GetRightVector();
        Right.NormalizeVector();
        Right.MultiplyByScalar(0.1);

        const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Right);
        p_GlobalStates.Camera.SetCameraPosition(Result);
        break;
      }

      case "a": 
      {
        const Right: Vector3d = p_GlobalStates.Camera.GetRightVector();
        Right.NormalizeVector();
        Right.MultiplyByScalar(-0.1); 

        const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Right);
        p_GlobalStates.Camera.SetCameraPosition(Result);
        break;
      }

      case "w": 
      {
        const Foward: Vector3d = p_GlobalStates.Camera.GetFowardVector();
        Foward.NormalizeVector();
        Foward.MultiplyByScalar(-0.1); 

        const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Foward);
        p_GlobalStates.Camera.SetCameraPosition(Result);
        break;
      }

      case "s": 
      {
        const Foward: Vector3d = p_GlobalStates.Camera.GetFowardVector();
        Foward.NormalizeVector();
        Foward.MultiplyByScalar(+0.1); 

        const Result: Vector3d = p_GlobalStates.Camera.GetCameraPosition().AddToNew(Foward);
        p_GlobalStates.Camera.SetCameraPosition(Result);
        break;
      }

      case "y":
      {
        p_GlobalStates.SceneObjects[0].ObjectTransform.RotateHorizontally(-0.1)
        break;
      }

      case "u":
      {
        p_GlobalStates.SceneObjects[0].ObjectTransform.RotateHorizontally(0.1)
        break;
      }

      case "h":
      {
        p_GlobalStates.SceneObjects[0].ObjectTransform.RotateVertically(-0.1)
        break;
      }

      case "j":
      {
        p_GlobalStates.SceneObjects[0].ObjectTransform.RotateVertically(0.1)
        break;
      }
    }

    //calculating mouse directions
    

}