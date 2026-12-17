import type Triangle from "./interface/triangle";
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

}
