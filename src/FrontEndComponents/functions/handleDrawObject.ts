import type Pixel from "../../renderer/interface/Pixel";
import type SceneObject from "../../renderer/interface/SceneObject";
import type Triangle from "../../renderer/interface/triangle";
import type Vector4d from "../../renderer/interface/Vector4d";
import type Matrix from "../../renderer/Matrix";
import type Mesh from "../../renderer/Mesh";
import Vector3d from "../../renderer/Vector3d";
import type GlobalStates from "../interface/GlobalStates";

export default function handleDrawObject( p_CurrentSceneObject: SceneObject, p_GlobalStates : GlobalStates)
{
    const ObjectMesh : Mesh = p_CurrentSceneObject.ObjectMesh;
    const ObjectColors : Pixel[] = ObjectMesh.GetMeshColors();

    const MoveObjectToWorldPosition : Matrix =  
    p_CurrentSceneObject.ObjectTransform.GetModelMatrix();
    
    const MoveObjectToCameraWorld : Matrix = 
    p_GlobalStates.Camera.GetViewMatrix();
    
    const PutObjectInScale  : Matrix = 
    p_GlobalStates.Camera.GetProjectionMatrix();

    const PutObjectInCamerasWorld : Matrix = 
    PutObjectInScale
    .Multiply4x4Matrices(MoveObjectToCameraWorld
        .Multiply4x4Matrices(MoveObjectToWorldPosition)
    );
    
    const ObjectVertices  : Vector3d[] = 
    ObjectMesh.GetMeshVertices();
    
    const ObjectTriangles : Triangle[] = 
    ObjectMesh.GetMeshTriangles();

    let VerticesInCameraWorld : Vector4d[] = Array.from( {length: ObjectVertices.length} ) ;
    let VerticesInWorld       : Vector3d[] = Array.from( {length: ObjectVertices.length} ) ;

    for(let i = 0; i < ObjectVertices.length; i++)
    {
        VerticesInCameraWorld[i] = PutObjectInCamerasWorld.GetVector4d( ObjectVertices[i]) ;
        
        const VerticesToWorldPosition : Vector4d  =  MoveObjectToWorldPosition.GetVector4d( ObjectVertices[i] ) ;
        VerticesInWorld[i] = 
            new Vector3d
            ( 
                (VerticesToWorldPosition.x / VerticesToWorldPosition.w), 
                (VerticesToWorldPosition.y / VerticesToWorldPosition.w), 
                (VerticesToWorldPosition.z / VerticesToWorldPosition.w) 
            ) 
        
    }

    for(let i = 0; i < ObjectTriangles.length; i++)
    {
        const CurrentTriangleFace :Triangle = ObjectTriangles[i];

        const CameraWorldPositionVertice0 :Vector4d = VerticesInCameraWorld[CurrentTriangleFace.VerticeTriangle0];
        const CameraWorldPositionVertice1 :Vector4d = VerticesInCameraWorld[CurrentTriangleFace.VerticeTriangle1];
        const CameraWorldPositionVertice2 : Vector4d = VerticesInCameraWorld[CurrentTriangleFace.VerticeTriangle2];

        //use this to calculate face Brightness
        const ModelWorldPositionVertice0 :Vector3d = VerticesInWorld[CurrentTriangleFace.VerticeTriangle0];
        const ModelWorldPositionVertice1 :Vector3d = VerticesInWorld[CurrentTriangleFace.VerticeTriangle1];
        const CModelWorldPositionVertice2 : Vector3d = VerticesInWorld[CurrentTriangleFace.VerticeTriangle2]; 

        const Corners : Vector4d[] = [CameraWorldPositionVertice0, CameraWorldPositionVertice1, CameraWorldPositionVertice2];

        const ClippedVertices : Vector4d[] = ObjectMesh.ApplySutherlandClipping(Corners);

        if(ClippedVertices.length < 3) continue;

        for(let y = 1; y + 1 < ClippedVertices.length; y++)
        {
            
            const FirstCorner : Vector4d = ClippedVertices[0];
            const SecondCorner : Vector4d = ClippedVertices[y];
            const ThirdCorner : Vector4d = ClippedVertices[y + 1];

            if(!ObjectMesh.ApplyBackfaceCulling( FirstCorner, SecondCorner, ThirdCorner)) continue;

            const ClippedPointOne : number[] = p_GlobalStates.PixelBuffer.PutPointToScreen(FirstCorner);
            const ClippedPointTwo : number[] = p_GlobalStates.PixelBuffer.PutPointToScreen(SecondCorner);
            const ClippedPointThree : number[] = p_GlobalStates.PixelBuffer.PutPointToScreen(ThirdCorner);

            const PixelColor : Pixel =  { ...ObjectColors[i] } ;

            const LightRay : Vector3d = p_GlobalStates.LightRay; 

            const FaceBrightness : number = p_GlobalStates.PixelBuffer.CalculateFaceBrightness
            (
                ModelWorldPositionVertice0.GetX(),
                ModelWorldPositionVertice0.GetY(),
                ModelWorldPositionVertice0.GetZ(),
                ModelWorldPositionVertice1.GetX(),
                ModelWorldPositionVertice1.GetY(),
                ModelWorldPositionVertice1.GetZ(),
                CModelWorldPositionVertice2.GetX(),
                CModelWorldPositionVertice2.GetY(),
                CModelWorldPositionVertice2.GetZ(),
                LightRay.GetX(),
                LightRay.GetY(),
                LightRay.GetZ()
            )

            PixelColor.Blue *= FaceBrightness;
            PixelColor.Green *= FaceBrightness;
            PixelColor.Red *= FaceBrightness;

            p_GlobalStates.PixelBuffer.DrawRasterizedTriangle
            (
                ClippedPointOne[0],
                ClippedPointOne[1],
                FirstCorner.z / FirstCorner.w,
                ClippedPointTwo[0],
                ClippedPointTwo[1],
                SecondCorner.z / SecondCorner.w,
                ClippedPointThree[0],
                ClippedPointThree[1],
                ThirdCorner.z / ThirdCorner.w,
                PixelColor
            )

        }
    }

}