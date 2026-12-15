import type GlobalStates from "../interface/GlobalStates";
import handleInput from "./handleInput";


export default function HandleGameProcess(p_GlobalStates : GlobalStates)
{
    
    if(p_GlobalStates.LastKeyPressed != "") 
        handleInput(p_GlobalStates);

    // draw into PixelBuffer here
}