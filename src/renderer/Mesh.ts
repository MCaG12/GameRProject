import type Triangle from "./interface/triangle";
import type Vector4d from "./interface/Vector4d";
import Vector3d from "./Vector3d";

const c_s_vertice = 'v';
const c_s_face    = 'f';
const c_face_indexZero = 0;

const c_VerticeIndexZero = 0;
const c_VerticeIndexOne = 1;
const c_VerticeIndexTwo = 2;

const c_RestOfLineInfoAfterTypeAndEmptySpace = 2;

const c_thirdFaceIndex = 2; // begin the face loop on the end of the first polygon triangle group

interface MeshOperations
{
    LoadOBJModelFile(p_s_ModelFile : string) : void;
    GetMeshVertices() : Vector3d[];
    GetMeshTriangles() : Triangle[];
    ApplySutherlandClipping( corners :Vector4d[]) : Vector4d[];
    ApplyBackfaceCulling( p_CornerOne: Vector4d , p_CornerTwo: Vector4d , p_CornerThree: Vector4d) : boolean;
    
}


export default class Mesh implements MeshOperations
{
    private Vertices :Vector3d[];
    private Triangles :Triangle[];

    constructor()
    {
        this.Triangles = [];
        this.Vertices  = [];
    }

    async LoadOBJModelFile(p_s_ModelFile: string) : Promise<void>
    {
        const response = await fetch(p_s_ModelFile);

        if (!response.ok)
            throw new Error(`Failed to load OBJ: ${response.status}`);

        const fileContent = await response.text();

        const lines = fileContent.split(/\r?\n/);

        for await (const line of lines) 
        {
            const LineType = line[0];
            
            if(LineType == c_s_vertice)
            {
                const LineInfo = 
                line.trim()
                .substring(c_RestOfLineInfoAfterTypeAndEmptySpace, line.length)
                .split(' ');

                const vertice :Vector3d = new Vector3d(Number(LineInfo[c_VerticeIndexZero]), Number(LineInfo[c_VerticeIndexOne]), Number(LineInfo[c_VerticeIndexTwo])) 


                this.Vertices.push(vertice);

            }

            if(LineType == c_s_face)
            {
                const LineInfo = 
                line.trim()
                .substring(c_RestOfLineInfoAfterTypeAndEmptySpace, line.length)
                .split(' ');
                 const [type, ...values] = line.trim().split(/\s+/);
                 const indices = values.map(v => parseInt(v.split("/")[0], 10) - 1);

                for (let i = 2; i < indices.length; i++)
                {
                    this.Triangles.push({
                        VerticeTriangle0: indices[0],
                        VerticeTriangle1: indices[i - 1],
                        VerticeTriangle2: indices[i],
                    });
                }
                // for(let i = c_thirdFaceIndex; i < LineInfo.length; i++)
                // {
                //     const currFaceTriangle : Triangle = 
                //     {
                //         VerticeTriangle0:  Number(LineInfo[c_face_indexZero]) - 1,
                //         VerticeTriangle1:  Number(LineInfo[i - 1]) - 1,
                //         VerticeTriangle2:  Number(LineInfo[i]) - 1
                //     }

                //     this.Triangles.push( currFaceTriangle );
                // }
            }
            
        }
    }

    GetMeshVertices() : Vector3d[]
    {
        return this.Vertices;
    }

    GetMeshTriangles() : Triangle[]
    {
        return this.Triangles;
    }

    Lerp( p_n_ValOne : number, p_n_ValTwo : number, p_n_MultiplicationFactor : number) : number
    {
        return (p_n_ValOne + (p_n_ValTwo - p_n_ValOne) * p_n_MultiplicationFactor) ;
    }

    ApplyLerpToVector4d( p_FaceOne : Vector4d, p_FaceTwo : Vector4d, p_n_MultiplicationFactor : number )
    {
        const Result : Vector4d = 
        {
            x:0,
            y:0,
            z:0,
            w:0
        };

        Result.x = ( this.Lerp(p_FaceOne.x, p_FaceTwo.x , p_n_MultiplicationFactor) );
        Result.y = ( this.Lerp(p_FaceOne.y, p_FaceTwo.y , p_n_MultiplicationFactor) );
        Result.z = ( this.Lerp(p_FaceOne.z, p_FaceTwo.z , p_n_MultiplicationFactor) );
        Result.w = ( this.Lerp(p_FaceOne.w, p_FaceTwo.w , p_n_MultiplicationFactor) );

        return Result;
    }

    ApplySutherlandClipping( corners :Vector4d[]) : Vector4d[]
    {
        const Result : Vector4d[] = [];

        for(let i = 0; i < corners.length; i++)    
        {
            let currentFace : Vector4d = corners[i];
            let nextFace : Vector4d   = corners[(i+1)%corners.length];

            const currentFaceDistance =  (currentFace.z + currentFace.w ) ;
            const nextFaceDistance    =  (nextFace.z + nextFace.w ) ;

            const isCurrentFaceFront = (currentFaceDistance >= 0);
            const isNextFaceFront    = (nextFaceDistance >= 0);

            if(isCurrentFaceFront && isNextFaceFront)
            {
                Result.push(nextFace)
                continue;
            }

            if(isCurrentFaceFront && !isNextFaceFront)
            {
                const Distance = currentFaceDistance / (currentFaceDistance - nextFaceDistance);
                Result.push( this.ApplyLerpToVector4d( currentFace, nextFace, Distance ) );
                continue;  
            }

            if(!isCurrentFaceFront && isNextFaceFront)
            {
                const Distance = currentFaceDistance / (currentFaceDistance - nextFaceDistance);
                Result.push( this.ApplyLerpToVector4d( currentFace, nextFace, Distance ) );
                Result.push(nextFace);
                continue;    
            }

            if(!isCurrentFaceFront && !isNextFaceFront) continue;
        }

        return Result;
    }

    ApplyBackfaceCulling( p_CornerOne: Vector4d , p_CornerTwo: Vector4d , p_CornerThree: Vector4d) : boolean
    {
        // float x0 = v0.x / v0.w, y0 = v0.y / v0.w;
        // float x1 = v1.x / v1.w, y1 = v1.y / v1.w;
        // float x2 = v2.x / v2.w, y2 = v2.y / v2.w;
        // float signedArea = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);


        // return signedArea > 0.0f;

        const CornerOneNormalizedXandY :number[]   = [p_CornerOne.x / p_CornerOne.w, p_CornerOne.y / p_CornerOne.w];
        const CornerTwoNormalizedXandY :number[]   = [p_CornerTwo.x / p_CornerTwo.w, p_CornerTwo.y / p_CornerTwo.w];
        const CornerThreeNormalizedXandY :number[] = [p_CornerThree.x / p_CornerThree.w, p_CornerThree.y / p_CornerThree.w];

        const signedArea = 
        ( ( CornerTwoNormalizedXandY[0] - CornerOneNormalizedXandY[0] ) * ( CornerThreeNormalizedXandY[1] - CornerOneNormalizedXandY[1] ) )
        - ( ( CornerTwoNormalizedXandY[1] - CornerOneNormalizedXandY[1] ) * ( CornerThreeNormalizedXandY[0] - CornerOneNormalizedXandY[0] ) )

        return signedArea > 0;
    }

}
