import type CarAction from "../interface/CarAction";
import type GlobalStates from "../interface/GlobalStates";
import HandleCarUpdate from "./GameLogic/HandleCarUpdate";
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

    console.log("CurrentInputInformation");
    console.log("Throttle" + CurrentInputInformation.n_Throttle + "Steer" + CurrentInputInformation.n_Steer);

    //temporary only one car is being considered rn
    HandleCarUpdate( p_GlobalStates.SceneCarStates[0] ,CurrentInputInformation );

    // Cars have updated their States, udpate the transofmrs acordingly
    // HandleCarTransforms()

    handleDrawScene(p_GlobalStates);

    
}