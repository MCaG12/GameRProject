import type Camera from "../../renderer/Camera";
import type Display from "../../renderer/Display";
import type SceneObject from "../../renderer/interface/SceneObject";
import type ScreenCoordinate from "../../renderer/interface/ScreenCoordinate";
import type Vector3d from "../../renderer/Vector3d";

export default interface GlobalStates
{
    GameStep : number;

    GridWidth : number;
    GridHeight : number;

    PixelBuffer : Display;

    SceneObjects : SceneObject[];
    Camera       : Camera;

    LightRay : Vector3d;

    MonitorWidth: number;
    MonitorHeight: number;
    MonitorCenter : ScreenCoordinate;

    //user dependent Variables
    LastKeyPressed : string;
    CurrentMousePosition : ScreenCoordinate;
}