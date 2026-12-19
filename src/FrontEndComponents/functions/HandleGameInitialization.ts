import Camera from "../../renderer/Camera";
import Display from "../../renderer/Display";
import type Pixel from "../../renderer/interface/Pixel";
import type SceneObject from "../../renderer/interface/SceneObject";
import Mesh from "../../renderer/Mesh";
import Translation from "../../renderer/Transform";

import Vector3d from "../../renderer/Vector3d";
import type GlobalStates from "../interface/GlobalStates";

const c_n_Width = 400;
const c_n_Height = 400;
const c_n_Step = 1000 / 60;

const c_DefaultPixel : Pixel =
{
    Red   : 0,
    Blue  : 0,
    Green : 0
}

const Models: [string, Translation][] = [
  [
    "/models/Untitled.obj",
    new Translation(
      new Vector3d(0, 0, -5),
      new Vector3d(0, 0, 0),
      new Vector3d(1, 1, 1)
    ),
  ],

];


export default async function HandleGameInitialization() : Promise<GlobalStates>
{
    const InitializedGlobalStates : GlobalStates  =
    { 
        GameStep : c_n_Step,

        GridWidth: c_n_Width,

        GridHeight: c_n_Height, 

        PixelBuffer : new 
        Display(c_n_Width, c_n_Height, c_DefaultPixel), 

        SceneObjects: [],

        Camera : new 
        Camera(c_n_Width, c_n_Height, new Vector3d(0,0,0), 45),

        LightRay: new
        Vector3d(0.3, 0, 0.5),

        MonitorWidth: window.screen.width,
        MonitorHeight: window.screen.height,

        MonitorCenter: 
        {
          CoordinateX: 0,
          CoordinateY: 0
        },

        //user dependent Variables
        LastKeyPressed: "",

        CurrentMousePosition:
        {
          CoordinateX: 0,
          CoordinateY: 0
        } 
    }

    InitializedGlobalStates.LightRay.NormalizeVector();

    InitializedGlobalStates.MonitorCenter.CoordinateX = 
    Math.round(InitializedGlobalStates.MonitorWidth / 2)

    InitializedGlobalStates.MonitorCenter.CoordinateY =
    Math.round(InitializedGlobalStates.MonitorHeight / 2)

    for(let modelFilePath of Models)
    {
        let modelMesh : Mesh = new Mesh();
        await modelMesh.LoadOBJModelFile(modelFilePath[0])

        let modelTranslation : Translation = modelFilePath[1];
        
        const SceneObject : SceneObject = 
        {
            ObjectTransform: modelTranslation,
            ObjectMesh: modelMesh
        }

        InitializedGlobalStates.SceneObjects.push(SceneObject);
    }

   return InitializedGlobalStates;
}