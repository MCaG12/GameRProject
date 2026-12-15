import Display from "../../renderer/Display";
import type Pixel from "../../renderer/interface/Pixel";
import type GlobalStates from "../interface/GlobalStates";

const c_n_Width = 800;
const c_n_Height = 800;
const c_n_Step = 1000 / 60

const c_DefaultPixel : Pixel =
{
    Red   : 0,
    Blue  : 0,
    Green : 0
}


export default function HandleGameInitialization() : GlobalStates
{
    const InitializedGlobalStates =
    { 
        TESTx : 0, 
        TESTy: 0, 
        GameStep : c_n_Step,
        GridWidth: c_n_Width,
        GridHeight: c_n_Height, 
        PixelBuffer : new Display(c_n_Width, c_n_Height, c_DefaultPixel), 
        LastKeyPressed: ""
    }

   return InitializedGlobalStates;
}