import { createReadStream } from "node:fs";
import Triangle from "./interface/triangle";
import Vertice from "./interface/vertice";
import { createInterface } from "node:readline";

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
    GetMeshVertices() : Vertice[];
    GetMeshTriangles() : Triangle[];
}


export default class Mesh implements MeshOperations
{
    private Vertices :Vertice[];
    private Triangles :Triangle[];

    constructor(  )
    {
        this.Triangles = [];
        this.Vertices  = [];
    }

    async LoadOBJModelFile(p_s_ModelFile : string) : Promise<void>
    {
        const fileStream = createReadStream(p_s_ModelFile, { encoding: 'utf8' });

        const rl = createInterface
        ({
            input: fileStream,
            crlfDelay: Infinity, 
        });

        for await (const line of rl) 
        {
            const LineType = line[0];
            
            if(LineType == c_s_vertice)
            {
                const LineInfo = 
                line.trim()
                .substring(c_RestOfLineInfoAfterTypeAndEmptySpace, line.length)
                .split(' ');

                const vertice : Vertice = 
                {
                    n_verticeIndex0 : Number(LineInfo[c_VerticeIndexZero]),
                    n_verticeIndex1 : Number(LineInfo[c_VerticeIndexOne]),
                    n_verticeIndex2 : Number(LineInfo[c_VerticeIndexTwo])
                };

                this.Vertices.push(vertice);

            }

            if(LineType == c_s_face)
            {
                const LineInfo = 
                line.trim()
                .substring(c_RestOfLineInfoAfterTypeAndEmptySpace, line.length)
                .split(' ');


                for(let i = c_thirdFaceIndex; i < LineInfo.length; i++)
                {
                    const currFaceTriangle : Triangle = 
                    {
                        VerticeTriangle0:  Number(LineInfo[c_face_indexZero]),
                        VerticeTriangle1:  Number(LineInfo[i - 1]),
                        VerticeTriangle2:  Number(LineInfo[i])
                    }

                    this.Triangles.push( currFaceTriangle );
                }
            }
            
        }
    }

    GetMeshVertices() : Vertice[]
    {
        return this.Vertices;
    }

    GetMeshTriangles() : Triangle[]
    {
        return this.Triangles;
    }

}
