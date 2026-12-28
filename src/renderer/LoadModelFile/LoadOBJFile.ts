import type Pixel from "../interface/Pixel";
import type Mesh from "../Mesh";
import Vector3d from "../Vector3d";
import type 
GenericLoadModelFileInterface from "./GenericLoadFileInterface";
import type Triangle from "../interface/triangle";
import type AdditionalFileInformationInterface from "./AdditionalFileInformation";


const c_s_vertice = 'v';
const c_s_face    = 'f';

const c_VerticeIndexZero = 0;
const c_VerticeIndexOne = 1;
const c_VerticeIndexTwo = 2;

const c_RestOfLineInfoAfterTypeAndEmptySpace = 2;

interface AbstractLoadOBJFile 
extends Omit<GenericLoadModelFileInterface, 'LoadFile'>
{
    LoadFile( 
        p_s_FilePath : string,
        p_Mesh : Mesh,
        p_AdditionalInformation: AdditionalFileInformationInterface
    ) : void
}

export default class ConcreteLoadOBJFile implements AbstractLoadOBJFile
{
    async LoadFile( 
        p_s_FilePath : string,
        p_Mesh : Mesh,
        p_AdditionalInformation: AdditionalFileInformationInterface
    ) : Promise<void>
    {
        const response = await fetch(p_s_FilePath);
        
        const MeshVertices : Vector3d[] 
        = p_Mesh.GetMeshVertices();
        
        const MeshFaces    : Triangle[] 
        = p_Mesh.GetMeshTriangles();
        
        let MeshColors   : Pixel[]    
        = [];

        if (!response.ok)
            throw new 
            Error(`Failed to load OBJ: ${response.status}`);

        const fileContent = await response.text();

        const lines = fileContent.split(/\r?\n/);

        for await (const line of lines) 
        {
            const LineType = line[0];
            
            if(LineType == c_s_vertice)
            {
                const LineInfo = 
                line.trim()
                .substring(
                    c_RestOfLineInfoAfterTypeAndEmptySpace, 
                    line.length)
                .split(' ');

                const vertice :Vector3d = 
                new Vector3d(Number(LineInfo[c_VerticeIndexZero]), Number(LineInfo[c_VerticeIndexOne]), Number(LineInfo[c_VerticeIndexTwo])) 


                MeshVertices.push(vertice);

            }

            if(LineType == c_s_face)
            {
                const LineInfo = 
                line.trim()
                .substring(
                    c_RestOfLineInfoAfterTypeAndEmptySpace, 
                    line.length)
                .split(' ');
                 
                const [type, ...values] = 
                line.trim().split(/\s+/);
                 
                const indices = 
                values.map(v => parseInt(v.split("/")[0], 10) - 1);

                for (let i = 2; i < indices.length; i++)
                {
                    MeshFaces.push({
                        VerticeTriangle0: indices[0],
                        VerticeTriangle1: indices[i - 1],
                        VerticeTriangle2: indices[i],
                    });
                }

            }
        }

        MeshColors = 
        Array.from(
            { length: MeshFaces.length }, 
            () => p_AdditionalInformation.s_DefaultColor
        );

        p_Mesh.SetMeshColors(MeshColors);
    }
}