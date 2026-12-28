import Matrix from "./Matrix";
import Vector3d from "./Vector3d";

interface TransformOperations 
{

    GetIdentityMatrix() : Matrix;
    GetTranslationMatrix( p_Translation : Vector3d ) : Matrix;
    GetScaleMatrix( p_Scale : Vector3d  ) : Matrix;

    GetRotationX( p_n_Degrees : number ) : Matrix;
    GetRotationY( p_n_Degrees : number ) : Matrix;
    GetRotationZ( p_n_Degrees : number ) : Matrix;

    RotateVertically( p_n_Scalar :number ) : void;
    RotateHorizontally( p_n_Scalar :number ) : void;

    GetModelMatrix() : Matrix;

    SetPosition( p_NewPosition : Vector3d ) : void;
    SetRotation (p_NewRotation : Vector3d ) : void;
}

export default class Translation implements TransformOperations 
{
    private Position : Vector3d;
    private Rotation : Vector3d;
    private Scale : Vector3d;

    constructor(p_Position : Vector3d, p_Rotation : Vector3d, p_Scale : Vector3d)
    {
        this.Rotation = p_Rotation;
        this.Position = p_Position;
        this.Scale = p_Scale;
    }

    GetIdentityMatrix() : Matrix
    {
        const result : Matrix = new Matrix(4,4,0);

        result.SetMatrixIndexValue(0,0,1);
        result.SetMatrixIndexValue(1,1,1);
        result.SetMatrixIndexValue(2,2,1);
        result.SetMatrixIndexValue(3,3,1);
      
        return result;
    }

    GetTranslationMatrix( p_Position : Vector3d ) : Matrix
    {
        const result : Matrix = this.GetIdentityMatrix();

        result.SetMatrixIndexValue(0,3, p_Position.GetX() );
        result.SetMatrixIndexValue(1,3, p_Position.GetY() );
        result.SetMatrixIndexValue(2,3, p_Position.GetZ() );

        return result;
    }

    GetScaleMatrix( p_Scale : Vector3d  ) : Matrix
    {
        const result : Matrix = this.GetIdentityMatrix();

        result.SetMatrixIndexValue(0,0, p_Scale.GetX() );
        result.SetMatrixIndexValue(1,1, p_Scale.GetY() );
        result.SetMatrixIndexValue(2,2, p_Scale.GetZ() );

        return result;
    }

    GetRotationX( p_n_Degrees : number ) : Matrix
    {
        const result : Matrix = this.GetIdentityMatrix();
        const DegreesRad = p_n_Degrees * Math.PI / 180;

        result.SetMatrixIndexValue(1,1, Math.cos(DegreesRad) );
        result.SetMatrixIndexValue(1,2, -Math.sin(DegreesRad));
        result.SetMatrixIndexValue(2,1, Math.sin(DegreesRad) );
        result.SetMatrixIndexValue(2,2, Math.cos(DegreesRad) );

        return result;
    }

    GetRotationY( p_n_Degrees : number ) : Matrix
    {
        const result : Matrix = this.GetIdentityMatrix();
        const DegreesRad = p_n_Degrees * Math.PI / 180;

        result.SetMatrixIndexValue(0,0, Math.cos(DegreesRad) );
        result.SetMatrixIndexValue(0,2, Math.sin(DegreesRad));
        result.SetMatrixIndexValue(2,0, -Math.sin(DegreesRad) );
        result.SetMatrixIndexValue(2,2, Math.cos(DegreesRad) );

        return result;
    }

    GetRotationZ( p_n_Degrees : number ) : Matrix
    {
        const result : Matrix = this.GetIdentityMatrix();
        const DegreesRad = p_n_Degrees * Math.PI / 180;

        result.SetMatrixIndexValue(0,0, Math.cos(DegreesRad) );
        result.SetMatrixIndexValue(0,1, -Math.sin(DegreesRad));
        result.SetMatrixIndexValue(1,0, Math.sin(DegreesRad) );
        result.SetMatrixIndexValue(1,1, Math.cos(DegreesRad) );

        return result;
    }

    GetModelMatrix() : Matrix
    {
        const WorldPosition : Matrix = this.GetTranslationMatrix(this.Position);
        const WorldScale : Matrix = this.GetScaleMatrix(this.Scale);
        const Rotation : Matrix = this.GetRotationY(this.Rotation.GetY())
                                        .Multiply4x4Matrices(this.GetRotationX(this.Rotation.GetX()))
                                        .Multiply4x4Matrices(this.GetRotationZ(this.Rotation.GetZ()));
        
        let result : Matrix = WorldPosition.Multiply4x4Matrices(Rotation).Multiply4x4Matrices(WorldScale);

        return result;
    }

    RotateVertically( p_n_Scalar :number ) : void
    {
        this.Rotation.SetX( this.Rotation.GetX() + p_n_Scalar);
        return;
    }

    RotateHorizontally( p_n_Scalar :number ) : void
    {
        //this.Rotation.SetX( this.Rotation.GetX() + p_n_Scalar);
        this.Rotation.SetY( this.Rotation.GetY() + p_n_Scalar);
        //this.Rotation.SetZ( this.Rotation.GetZ() + p_n_Scalar);
    }

    SetPosition( p_NewPosition : Vector3d ) : void
    {
        this.Position = p_NewPosition;
    }

    SetRotation (p_NewRotation : Vector3d ) : void
    {
        this.Rotation = p_NewRotation;
    }
}