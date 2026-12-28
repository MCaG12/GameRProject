import type GlobalStates from "../interface/GlobalStates";
import handleDrawObject from "./handleDrawObject";

export default function handleDrawScene(
    p_GlobalStates : GlobalStates
)
{
    p_GlobalStates.PixelBuffer.ClearPixelBuffer();
    for( 
        const CurrentSceneObject of 
        p_GlobalStates.SceneObjects 
    )
    {
        handleDrawObject(CurrentSceneObject, p_GlobalStates)
    }

}


