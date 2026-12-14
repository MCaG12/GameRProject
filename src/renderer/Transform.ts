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
    GetModelMatrix() : Matrix;

}

class Translation implements TransformOperations 
{

    GetIdentityMatrix() : Matrix
    {
        
    }

    GetTranslationMatrix( p_Translation : Vector3d ) : Matrix;
    GetScaleMatrix( p_Scale : Vector3d  ) : Matrix;
    GetRotationX( p_n_Degrees : number ) : Matrix;
    GetRotationY( p_n_Degrees : number ) : Matrix;
    GetRotationZ( p_n_Degrees : number ) : Matrix;
    GetModelMatrix() : Matrix;

}