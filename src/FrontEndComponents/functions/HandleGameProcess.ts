import type GlobalStates from "../interface/GlobalStates";
import handleDrawScene from "./HandleDrawScene";
import handleInput from "./handleInput";


export default function HandleGameProcess(p_GlobalStates : GlobalStates)
{
    
    //handling player inputs
    //if(p_GlobalStates.LastKeyPressed != "") 
        //handleInput(p_GlobalStates);

    handleInput(p_GlobalStates);
    // drawing into PixelBuffer 
    handleDrawScene(p_GlobalStates);
    
}