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

    //temporary only one car is being considered rn
    HandleCarUpdate( 
        p_GlobalStates.SceneCarStates[0] ,
        CurrentInputInformation,
        p_GlobalStates.GameDt
    );

    // console.log("CurrentCarStateInformation");
    console.log(
        `Position: (${p_GlobalStates.SceneCarStates[0].Position.GetX()}, 
                    ${p_GlobalStates.SceneCarStates[0].Position.GetY()}, 
                    ${p_GlobalStates.SceneCarStates[0].Position.GetZ()})`,
        //`\nFaceDegrees: ${p_GlobalStates.SceneCarStates[0].n_FaceDegrees}`,
        `\nSpeed: ${p_GlobalStates.SceneCarStates[0].n_Speed}`,
        //`\nAcceleration: ${p_GlobalStates.SceneCarStates[0].c_n_Acceleration}`
    );

    // Cars have updated their States, udpate the transofmrs acordingly
    HandleUpdateModels(p_GlobalStates);

    handleDrawScene(p_GlobalStates);

    
}