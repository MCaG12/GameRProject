import type Camera from "../../renderer/Camera";
import type Display from "../../renderer/Display";
import type SceneObject from "../../renderer/interface/SceneObject";
import type Vector3d from "../../renderer/Vector3d";

export default interface GlobalStates
{
    TESTx: number;
    TESTy: number;

    GameStep : number;

    GridWidth : number;
    GridHeight : number;

    PixelBuffer : Display;
    LastKeyPressed : string;

    SceneObjects : SceneObject[];
    Camera       : Camera;

    LightRay : Vector3d;
}