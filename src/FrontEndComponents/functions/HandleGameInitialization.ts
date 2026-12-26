import { ChaseCamera } from "../../renderer/Camera";
import Display from "../../renderer/Display";
import type Pixel from "../../renderer/interface/Pixel";
import type SceneObject from "../../renderer/interface/SceneObject";
import type AdditionalFileInformationInterface from "../../renderer/LoadModelFile/AdditionalFileInformation";
import Mesh from "../../renderer/Mesh";
import Translation from "../../renderer/Transform";

import Vector3d from "../../renderer/Vector3d";
import type CarInformation from "../interface/CarInformation";
import type CarState from "../interface/CarState";
import type GlobalStates from "../interface/GlobalStates";

const c_n_Width = 400;
const c_n_Height = 400;
const c_n_Step = 1000 / 60;

const c_DefaultPixel : Pixel =
{
    Red   : 166,
    Blue  : 244,
    Green : 218
}

// this will be later on sorted from a list
const c_DefaultModelColor : Pixel =
{
    Red   : 0,
    Blue  : 0,
    Green : 225
}

const c_DebugPink : Pixel =
{
    Red   : 255,
    Blue  : 147,
    Green : 0
}

const c_DebugBlack : Pixel =
{
    Red   : 0,
    Blue  : 0,
    Green : 0
}



//initialize the cars
const Models: CarInformation[] = [
  {
    ModelFilePath: "/models/Car/CarBodyWithPaintableParts.obj",
    ModelTransform: new Translation(
      new Vector3d(0, 0, -5),
      new Vector3d(0, 0, 0),   // rotation: turn around Y
      new Vector3d(0.6, 0.6, 0.6)
    ),
    ModelState: { 
      Position: new Vector3d(0, 0, -5),
      n_FaceDegrees : 0,
      n_Speed : 0,
      c_n_Acceleration : 20
    }
  },
  {
    ModelFilePath: "",
    ModelTransform: new Translation(
      new Vector3d(0, -20, 0),
      new Vector3d(0, 0, 0),
      new Vector3d(1, 1, 1)
    ),
    ModelState: { 
      Position: new Vector3d(0, -20, 0),
      n_FaceDegrees : 90,
      n_Speed : 0,
      c_n_Acceleration : 20
    }
  }
  
];


export default async function HandleGameInitialization() : Promise<GlobalStates>
{
    const InitializedGlobalStates : GlobalStates  =
    { 
        GameStep : c_n_Step,
        GameDt : 60/1000,

        GridWidth: c_n_Width,

        GridHeight: c_n_Height, 

        PixelBuffer : new 
        Display(c_n_Width, c_n_Height, c_DefaultPixel), 

        SceneObjects: [],

        //Camera : new Camera(c_n_Width, c_n_Height, new Vector3d(0,0,0), 45),
        Camera : {} as ChaseCamera,

        LightRay: new
        Vector3d(0.5, 0.4, 0.5),

        MonitorWidth: window.screen.width,
        MonitorHeight: window.screen.height,

        MonitorCenter: 
        {
          CoordinateX: 0,
          CoordinateY: 0
        },

        //user dependent Variables
        LastKeyPressed: "",

        CurrentMouseDelta:
        {
          CoordinateX: 0,
          CoordinateY: 0
        },

        SceneCarStates:  []
    
    }

    InitializedGlobalStates.LightRay.NormalizeVector();

    InitializedGlobalStates.MonitorCenter.CoordinateX = 
    Math.round(InitializedGlobalStates.MonitorWidth / 2)

    InitializedGlobalStates.MonitorCenter.CoordinateY =
    Math.round(InitializedGlobalStates.MonitorHeight / 2)

    InitializedGlobalStates.CurrentMouseDelta.CoordinateX =
    0;

    InitializedGlobalStates.CurrentMouseDelta.CoordinateY =
    0;

    const LoadModelAdditionalInfo : AdditionalFileInformationInterface = 
    {
      s_DefaultColor: c_DefaultModelColor,
      b_FileUsesMTL: true
    } 

    for(let modelFilePath of Models)
    {
        let modelMesh : Mesh = new Mesh();
        await modelMesh.HandleModelFile(
          modelFilePath.ModelFilePath,
          LoadModelAdditionalInfo
        )

        let modelTranslation : Translation = modelFilePath.ModelTransform;
        
        const SceneObject : SceneObject = 
        {
            ObjectTransform: modelTranslation,
            ObjectMesh: modelMesh
        }

        InitializedGlobalStates.SceneObjects.push(SceneObject);

        const CarState : CarState =
        {
            Position : new Vector3d (0,0,0),
            n_FaceDegrees : 90,
            n_Speed : 0,
            c_n_Acceleration : 20
        }

        InitializedGlobalStates.SceneCarStates.push(CarState)
    }

    InitializedGlobalStates.SceneObjects[1].ObjectMesh.GenerateDebugGrid
    (
      32,32,16, c_DebugPink , c_DebugBlack
    );

    InitializedGlobalStates.Camera = 
      new ChaseCamera(
        InitializedGlobalStates.SceneCarStates[0],
        c_n_Width, 
        c_n_Height, 
        new Vector3d(0,0,0), 
        45
      )

    if(InitializedGlobalStates.Camera instanceof ChaseCamera)
    {
        InitializedGlobalStates.Camera.UpdateCameraState();
    }

   return InitializedGlobalStates;
}