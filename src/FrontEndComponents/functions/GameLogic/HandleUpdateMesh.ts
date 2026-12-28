import type Translation from "../../../renderer/Transform";
import Vector3d from "../../../renderer/Vector3d";
import type CarState from "../../../Networking/interface/CarState";

const c_n_Deg_ModelOffSet = 90;

export default
function HandleUpdateMesh(
    p_CarState : CarState,
    p_CarTransform : Translation   
)
{
    p_CarTransform.SetPosition(p_CarState.Position);
    
    const NewFaceAngle :number = 
    -p_CarState.n_FaceDegrees + c_n_Deg_ModelOffSet;

    p_CarTransform.SetRotation( new Vector3d( 0, NewFaceAngle, 0 ) );
}