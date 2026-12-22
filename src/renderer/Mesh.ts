import type Pixel from "./interface/Pixel";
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
    LoadOBJModelFile(
        p_s_ModelFile: string, 
        p_ModelColor : Pixel
    ) : Promise<void>
    GetMeshVertices() : Vector3d[];
    GetMeshTriangles() : Triangle[];
    GetMeshColors() : Pixel[];
    ApplySutherlandClipping( corners :Vector4d[]) : Vector4d[];
    ApplyBackfaceCulling( p_CornerOne: Vector4d , p_CornerTwo: Vector4d , p_CornerThree: Vector4d) : boolean;

}


export default class Mesh implements MeshOperations
{
    private Vertices  : Vector3d[];
    private Triangles : Triangle[];
    private Colors    : Pixel[];

    constructor()
    {
        this.Triangles = [];
        this.Vertices  = [];
        this.Colors    = [];
    }

    async LoadOBJModelFile(
        p_s_ModelFile: string, 
        p_ModelColor : Pixel
    ) : Promise<void>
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

            }
        }

        this.Colors = 
        Array.from({ length: this.Triangles.length }, () => p_ModelColor);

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
        if (
            p_CornerOne.w === 0 ||
            p_CornerTwo.w === 0 ||
            p_CornerThree.w === 0
        ) {
            return false;
        }
        const CornerOneNormalizedXandY :number[]   = [p_CornerOne.x / p_CornerOne.w, p_CornerOne.y / p_CornerOne.w];
        const CornerTwoNormalizedXandY :number[]   = [p_CornerTwo.x / p_CornerTwo.w, p_CornerTwo.y / p_CornerTwo.w];
        const CornerThreeNormalizedXandY :number[] = [p_CornerThree.x / p_CornerThree.w, p_CornerThree.y / p_CornerThree.w];

        const signedArea = 
        ( ( CornerTwoNormalizedXandY[0] - CornerOneNormalizedXandY[0] ) * ( CornerThreeNormalizedXandY[1] - CornerOneNormalizedXandY[1] ) )
        - ( ( CornerTwoNormalizedXandY[1] - CornerOneNormalizedXandY[1] ) * ( CornerThreeNormalizedXandY[0] - CornerOneNormalizedXandY[0] ) )

        return signedArea > 0;
    }

    GetMeshColors() : Pixel[]
    {
        return this.Colors;
    }

    GenerateDebugGrid( 
        p_n_Depth : number,
        p_n_Width : number,
        p_n_GridTileSize : number,
        p_BrightColor : Pixel,
        p_DarkColor : Pixel
    ) : void
    {
        this.Vertices = [];
        this.Triangles = [];

        const c_n_PickCenter = 0.5;

        const StartX = 
        -(p_n_Width * p_n_GridTileSize) * c_n_PickCenter;

        const StartZ = 
        -(p_n_Depth * p_n_GridTileSize) * c_n_PickCenter;

        for( let z = 0; z < p_n_Depth; z++)
        {
            for( let x = 0; x < p_n_Width; x++)
            {
                const baseIndex = this.Vertices.length;

                let TileColor : Pixel;

                if( (z + x) % 2 == 0 ) 
                    TileColor = p_BrightColor;
                else
                    TileColor = p_DarkColor;

                const TileFrontLeftCorner : number =
                StartX + (x * p_n_GridTileSize);

                const TileFrontRightCorner : number =
                TileFrontLeftCorner + p_n_GridTileSize;

                const TileBackLeftCorner : number =
                StartZ + (z * p_n_GridTileSize)

                const TileBackRightCorner : number =
                TileBackLeftCorner + p_n_GridTileSize;

                this.Vertices.push( new Vector3d(
                        TileFrontLeftCorner,
                        -4,
                        TileBackLeftCorner
                    )
                )

                this.Vertices.push( new Vector3d(
                        TileFrontLeftCorner,
                        -4,
                        TileBackRightCorner
                    )
                )

                this.Vertices.push( new Vector3d(
                        TileFrontRightCorner,
                        -4,
                        TileBackLeftCorner
                    )
                )

                this.Vertices.push( new Vector3d(
                        TileFrontRightCorner,
                        -4,
                        TileBackRightCorner
                    )
                )

                // triangle 1
                this.Triangles.push(
                    {
                        VerticeTriangle0: baseIndex,
                        VerticeTriangle1: baseIndex + 1,
                        VerticeTriangle2: baseIndex + 2
                    }
                )

                // triangle 2
                this.Triangles.push(
                    {
                        VerticeTriangle0: baseIndex + 1,
                        VerticeTriangle1: baseIndex + 3,
                        VerticeTriangle2: baseIndex + 2
                    }
                )

                this.Colors.push(TileColor);
                this.Colors.push(TileColor);
            }
        }
    }
}

