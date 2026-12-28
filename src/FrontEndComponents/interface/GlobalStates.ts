import type Camera from "../../renderer/Camera";
import type Display from "../../renderer/Display";
import type SceneObject from "../../renderer/interface/SceneObject";
import type ScreenCoordinate from "../../renderer/interface/ScreenCoordinate";
import type Vector3d from "../../renderer/Vector3d";
import type CarState from "../../Networking/interface/CarState";

export default interface GlobalStates
{
    GameStep : number;
    GameDt : number;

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
    CurrentMouseDelta : ScreenCoordinate;
    // every car will have its starting position sroted as well as its color 
    // it is necessary for the player to get
    //a reference for this car after all is initialized
    SceneCarStates : CarState[];

}