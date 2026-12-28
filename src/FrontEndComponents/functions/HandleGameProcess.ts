import { ChaseCamera } from "../../renderer/Camera";
import type CarAction from "../interface/CarAction";
import type GlobalStates from "../interface/GlobalStates";
import HandleCarUpdate from "./GameLogic/HandleCarUpdate";
import HandleUpdateModels from "./GameLogic/HandleUpdateModels";
import handleDrawScene from "./HandleDrawScene";
import handleInput from "./handleInput";


export default function HandleGameProcess(p_GlobalStates : GlobalStates)
{
    
    const CurrentInputInformation : CarAction = 
    {
        n_Throttle : 0,
        n_Steer : 0
    }

    handleInput(p_GlobalStates, CurrentInputInformation);

    HandleCarUpdate( 
        p_GlobalStates.SceneCarStates[0] ,
        CurrentInputInformation,
        p_GlobalStates.GameDt
    );

    // Cars have updated their States, udpate the transofmrs acordingly
    HandleUpdateModels(p_GlobalStates);

    if(p_GlobalStates.Camera instanceof ChaseCamera)
    {
        p_GlobalStates.Camera.UpdateCameraState();
    }

    handleDrawScene(p_GlobalStates); 
}