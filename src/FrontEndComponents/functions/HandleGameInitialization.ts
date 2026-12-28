import Camera, { ChaseCamera } from "../../renderer/Camera";
import Display from "../../renderer/Display";
import type Pixel from "../../renderer/interface/Pixel";
import type SceneObject from "../../renderer/interface/SceneObject";
import type AdditionalFileInformationInterface from "../../renderer/LoadModelFile/AdditionalFileInformation";
import Mesh from "../../renderer/Mesh";
import Translation from "../../renderer/Transform";

import Vector3d from "../../renderer/Vector3d";
import type CarInformation from "../interface/CarInformation";
import type CarState from "../../Networking/interface/CarState";
import type GlobalStates from "../interface/GlobalStates";
import { c_CarColorOne, c_CarColorTwo, c_DebugBlack, c_DebugPink, c_SkyColor } from "./GameInitialization/colors";

const c_n_Width = 400;
const c_n_Height = 400;
const c_n_Step = 1000 / 60;

const c_MaximumNumberColors = 2;

let c_CarColors : Pixel[] = 
[
  c_CarColorOne, c_CarColorTwo
];

const ModelsStartingXYZPosition : Vector3d[] = 
[
  new Vector3d(0, 0, -5),
  new Vector3d(0, 0, 0),
  new Vector3d(0, 0, 0),

]

//initialize the cars
const Models: CarInformation[] = [

  {
    ModelFilePath: "/models/Car/CarBodyWithPaintableParts.obj",
    ModelTransform: new Translation(
      ModelsStartingXYZPosition[0],
      new Vector3d(0, 0, 0),   // rotation: turn around Y
      new Vector3d(0.6, 0.6, 0.6)
    ),
    ModelState: { 
      Position: ModelsStartingXYZPosition[0],
      n_FaceDegrees : 0,
      n_Speed : 0,
      c_n_Acceleration : 20
    }
  },

  {
    ModelFilePath: "/models/Car/CarBodyWithPaintableParts.obj",
    ModelTransform: new Translation(
      ModelsStartingXYZPosition[1],
      new Vector3d(0, 0, 0),
      new Vector3d(0.6, 0.6, 0.6)
    ),
    ModelState: { 
      Position: ModelsStartingXYZPosition[1],
      n_FaceDegrees : 0,
      n_Speed : 0,
      c_n_Acceleration : 20
    }
  },

  {
    ModelFilePath: "",
    ModelTransform: new Translation(
      ModelsStartingXYZPosition[2],
      new Vector3d(0, 0, 0),
      new Vector3d(1, 1, 1)
    ),
    ModelState: { 
      Position: ModelsStartingXYZPosition[2],
      n_FaceDegrees : 90,
      n_Speed : 0,
      c_n_Acceleration : 20
    }
  }
  
];


export default async function HandleGameInitialization() : Promise<GlobalStates>
{
    //console.trace("HandleGameInitialization called");
    const InitializedGlobalStates : GlobalStates  =
    { 
        GameStep : c_n_Step,
        GameDt : 60/1000,

        GridWidth: c_n_Width,

        GridHeight: c_n_Height, 

        PixelBuffer : new 
        Display(c_n_Width, c_n_Height, c_SkyColor), 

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



    for(let i = 0; i < c_MaximumNumberColors; i++ )
    {
      const CurrentModel : CarInformation = Models[i];

      //pick a color for the currentCar
      const randomIndex : number = Math.floor(Math.random() * c_CarColors.length);

      const currentPickedColor : Pixel = c_CarColors[randomIndex];

      c_CarColors = c_CarColors.filter( (currentPixelColor : Pixel) => { return currentPixelColor != currentPickedColor } );

      const CurrentLoadModelAdditionalInfo : AdditionalFileInformationInterface = 
      {
        s_DefaultColor: currentPickedColor,
        b_FileUsesMTL: true
      }

      let modelMesh : Mesh = new Mesh();
      await modelMesh.HandleModelFile(
        CurrentModel.ModelFilePath,
        CurrentLoadModelAdditionalInfo
      )

      let modelTranslation : Translation = CurrentModel.ModelTransform;
      
      const SceneObject : SceneObject = 
      {
          ObjectTransform: modelTranslation,
          ObjectMesh: modelMesh
      }

      InitializedGlobalStates.SceneObjects.push(SceneObject);

      const CarState : CarState =
      CurrentModel.ModelState

      InitializedGlobalStates.SceneCarStates.push(CarState)
    }

    //push in the grid
    const GridObject : SceneObject = 
    {
        ObjectTransform: Models[2].ModelTransform,
        ObjectMesh: new Mesh
    }
    InitializedGlobalStates.SceneObjects.push(GridObject);

    InitializedGlobalStates.SceneObjects[2].ObjectMesh.GenerateDebugGrid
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