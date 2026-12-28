import type CarState from "../FrontEndComponents/interface/CarState";
import Matrix from "./Matrix";
import Vector3d from "./Vector3d";

interface CameraOperations
{
    GetPitch() : number;
    GetYaw() : number;
    SetPitch( p_n_Pitch : number ) : void;
    SetYaw( p_n_Yaw : number ) : void;

    GetCameraPosition() : Vector3d;
    SetCameraPosition ( p_NewPosition : Vector3d ) : void;

    GetCameraFOV() : number;
    GetCameraFOVRad() : number;
    GetFowardVector() : Vector3d;

    GetProjectionMatrix() : Matrix;
    GetViewMatrix() : Matrix;
};

export default class Camera implements CameraOperations
{
    private CameraYaw : number;
    private CameraPitch : number;
    private NearCameraPlane : number = 0.1;
    private FarCameraPlane : number = 10000; 
    private CameraFOV : number = 90;
    private CameraWidth : number;
    private CameraHeight : number;
    private CameraPosition : Vector3d;
    private AspectRatio : number;

    constructor
    (
        p_n_CameraWidth : number,
        p_n_CameraHeight : number,
        p_CameraPosition : Vector3d,
        p_n_CameraFov : number
    )
    {
        this.CameraWidth = p_n_CameraWidth;
        this.CameraHeight = p_n_CameraHeight;
        this.CameraPosition = p_CameraPosition;
        this.CameraYaw = -90;
        this.CameraPitch = 0;
        this.CameraFOV = p_n_CameraFov;
        this.AspectRatio = p_n_CameraWidth / p_n_CameraHeight;
    }

    GetPitch() : number
    {
        return this.CameraPitch;
    }

    GetYaw() : number
    {
        return this.CameraYaw;
    }

    SetPitch( p_n_Pitch : number ) : void
    {
        this.CameraPitch = p_n_Pitch;
    }

    SetYaw( p_n_Yaw : number ) : void
    {
        this.CameraYaw = p_n_Yaw;
    }

    GetCameraPosition() : Vector3d
    {
        return this.CameraPosition;
    }

    SetCameraPosition ( p_NewPosition : Vector3d ) : void
    {
        this.CameraPosition = p_NewPosition;
    }

    GetCameraFOV() : number
    {
        return this.CameraFOV;
    }

    GetCameraFOVRad() : number
    {
        return this.CameraFOV / Math.PI;
    }

    GetFowardVector() : Vector3d
    {
        const n_YawRad = (this.GetYaw()) * Math.PI / 180;
        const n_PitchRad = (this.GetPitch()) * Math.PI/ 180;

        const n_ResultX = Math.cos(n_PitchRad) * Math.cos(n_YawRad);
        const n_ResultY = Math.sin(n_PitchRad);
        const n_ResultZ = Math.sin(n_YawRad) * Math.cos(n_PitchRad);

        const Result : Vector3d = new Vector3d
        (
            n_ResultX,
            n_ResultY,
            n_ResultZ
        );
        return Result;
    }

    GetRightVector() : Vector3d
    {
        const Up : Vector3d = new Vector3d( 0,1,0 );
        const Foward : Vector3d = this.GetFowardVector();

        const result : Vector3d = Foward.GetVectorCrossProduct(Up);

        return result;
    }

    GetProjectionMatrix() : Matrix
    {
        const PerspectiveScale = (1 / Math.tan(this.GetCameraFOVRad() / 2.0 ));
        let result : Matrix = new Matrix (4,4,0);
        
        result.SetMatrixIndexValue(0,0, PerspectiveScale / this.AspectRatio);
        result.SetMatrixIndexValue(1,1, PerspectiveScale);
        result.SetMatrixIndexValue(2,2 , (this.FarCameraPlane + this.NearCameraPlane) / (this.NearCameraPlane - this.FarCameraPlane) );
        result.SetMatrixIndexValue(3,2, -1);
        result.SetMatrixIndexValue(2,3 , (2 * this.FarCameraPlane * this.NearCameraPlane) / (this.NearCameraPlane - this.FarCameraPlane) );

        return result;
    }

    GetViewMatrix() : Matrix
    {
        const RightVec = this.GetRightVector();
        const FowardVec = this.GetFowardVector();

        const Up : Vector3d = RightVec.GetVectorCrossProduct(FowardVec)
        Up.NormalizeVector();

        const result : Matrix = new Matrix(4,4,0);

        result.SetMatrixIndexValue(0,0, RightVec.GetX() );
        result.SetMatrixIndexValue(0,1, RightVec.GetY() );
        result.SetMatrixIndexValue(0,2, RightVec.GetZ() );

        result.SetMatrixIndexValue(1,0, Up.GetX() );
        result.SetMatrixIndexValue(1,1, Up.GetY() );
        result.SetMatrixIndexValue(1,2, Up.GetZ() );

        result.SetMatrixIndexValue(2,0, -FowardVec.GetX() );
        result.SetMatrixIndexValue(2,1, -FowardVec.GetY() );
        result.SetMatrixIndexValue(2,2, -FowardVec.GetZ() );

        result.SetMatrixIndexValue(0,3, -RightVec.GetDotProduct(this.CameraPosition) );
        result.SetMatrixIndexValue(1,3, -Up.GetDotProduct(this.CameraPosition) );
        result.SetMatrixIndexValue(2,3, FowardVec.GetDotProduct(this.CameraPosition) );
        result.SetMatrixIndexValue(3,3, 1 );

        return result;
    }

}

export class ChaseCamera extends Camera
{
    private ReferenceCar : CarState;

    constructor
    (
        p_ReferenceCar : CarState,
        p_n_CameraWidth : number,
        p_n_CameraHeight : number,
        p_CameraPosition : Vector3d,
        p_n_CameraFov : number
    )
    {
        super
        (
            p_n_CameraWidth,
            p_n_CameraHeight,
            p_CameraPosition,
            p_n_CameraFov
        )
        
        this.ReferenceCar = p_ReferenceCar;
    }

    SetCameraReferenceCar( p_ReferenceCar : CarState ) : void
    {
        this.ReferenceCar = p_ReferenceCar;
    }

    UpdateCameraState () : void
    {
        const currentCarPosition = this.ReferenceCar.Position;

        const CarDegreeRad : number = 
        (this.ReferenceCar.n_FaceDegrees * Math.PI) / 180;

        const CarFowardX : number = Math.cos(CarDegreeRad);

        const CarFowardZ : number = Math.sin(CarDegreeRad)

        const NewCameraPosition : Vector3d = 
        new Vector3d( 
            currentCarPosition.GetX() - ( CarFowardX * 8 * 1.2 ) ,
            currentCarPosition.GetY() + 4,
            currentCarPosition.GetZ() - ( CarFowardZ * 8  * 1.2)
        );

        this.SetCameraPosition(NewCameraPosition);

        const DirectionX : number 
        = currentCarPosition.GetX() - NewCameraPosition.GetX();

        const DirectionY : number 
        = currentCarPosition.GetY() - NewCameraPosition.GetY();

        const DirectionZ : number 
        =  currentCarPosition.GetZ() - NewCameraPosition.GetZ();

        const Length : number 
        = Math.sqrt( 
            ( DirectionX * DirectionX) + 
            ( DirectionY * DirectionY) + 
            ( DirectionZ * DirectionZ) 
        )

        const yawDegrees : number
        = Math.atan2(DirectionZ, DirectionX) * 180 / Math.PI;

        const pitchDegrees : number
        = Math.asin(DirectionY / Length) * 180 / Math.PI;

        this.SetYaw(yawDegrees);

        // console.log(
        // "[CAM]",
        //     "carPos", currentCarPosition.GetX().toFixed(2), 
        //     currentCarPosition.GetY().toFixed(2), 
        //     currentCarPosition.GetZ().toFixed(2),
        //     "| heading", this.ReferenceCar.n_FaceDegrees.toFixed(1),
        //     "| camPos", NewCameraPosition.GetX().toFixed(2), 
        //     NewCameraPosition.GetY().toFixed(2), 
        //     NewCameraPosition.GetZ().toFixed(2),
        //     "| dir", DirectionX.toFixed(2), 
        //     DirectionY.toFixed(2), 
        //     DirectionZ.toFixed(2),
        //     "| len", length.toFixed(2),
        //     "| yaw", yawDegrees.toFixed(1), "pitch", pitchDegrees.toFixed(1)
        // );
    }

}