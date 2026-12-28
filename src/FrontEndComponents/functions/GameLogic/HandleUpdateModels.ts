import type GlobalStates from "../../interface/GlobalStates";
import HandleUpdateMesh from "./HandleUpdateMesh";

export default
function HandleUpdateModels(
    p_GlobalStates : GlobalStates
) : void
{

    for( 
        const [Index, CurrentCarState] of 
        p_GlobalStates.SceneCarStates.entries()
    )
    {
        HandleUpdateMesh(
            CurrentCarState, 
            p_GlobalStates
                .SceneObjects[Index]
                .ObjectTransform
        )
    }
}