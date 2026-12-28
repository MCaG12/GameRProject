import type Mesh from "../Mesh";




export default interface
GenericLoadModelFileInterface
{
    LoadFile( 
        p_s_FilePath : string,
        p_Mesh : Mesh 
    ) : void
}