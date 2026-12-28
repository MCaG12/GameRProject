import type Pixel from "../interface/Pixel";
import type Triangle from "../interface/triangle";
import type Mesh from "../Mesh";
import Vector3d from "../Vector3d";
import type AdditionalFileInformationInterface from "./AdditionalFileInformation";
import type GenericLoadModelFileInterface from "./GenericLoadFileInterface";

const c_s_vertice = 'v';
const c_s_face    = 'f';
const c_s_MtlFile     = 'mtllib';
const c_s_MtlFileNewMaterial = 'newmtl';
const c_s_MtlColorIntensities = 'Kd';
const c_s_MtlUseMaterial = 'usemtl';
const c_s_SacrificeColorTag = 'PaintOverMeColor';

const c_VerticeIndexZero = 0;
const c_VerticeIndexOne = 1;
const c_VerticeIndexTwo = 2;

const c_RestOfLineInfoAfterTypeAndEmptySpace = 2;

const c_n_PixelColorDeNormalization = 255;

const c_n_FirstLineWord = 0;
const c_n_SecondLineWord = 1;
const c_n_ThirdLineWord = 2;
const c_n_FourthLineWord = 3;

interface AbstractLoadOBJandMTLFile 
extends Omit<GenericLoadModelFileInterface, 'LoadFile'>
{
    LoadFile( 
        p_s_FilePath : string,
        p_Mesh : Mesh,
        p_AdditionalInformation : AdditionalFileInformationInterface
    ) : void
}

export default 
class ConcreteLoadOBJandMTLFile implements AbstractLoadOBJandMTLFile
{
    async LoadMtlFile(
        p_s_FilePath : string,
        p_MtlMaterialsAndColors : Map<string, Pixel>,
        p_AdditionalInformation : AdditionalFileInformationInterface
    )
    {
        const FileEndWithoutExtensionIndex : number 
        =  p_s_FilePath.length - 4;
        
        let MtlFilePath = p_s_FilePath.substring(0, FileEndWithoutExtensionIndex);

        MtlFilePath += '.mtl'; 

        const response = await fetch(MtlFilePath);

        if(!response.ok)
            throw new 
            Error(`Failed to load OBJ: ${response.status}`);

        const fileContent = await response.text();

        const Lines = fileContent.split(/\r?\n/);
        let CurrentMaterialName : string = "";

        for await (const line of Lines) 
        {
            const CurrentLineWords = line.split(" ");
            
            if(
                CurrentLineWords[c_n_FirstLineWord] == 
                c_s_MtlFileNewMaterial
            )
            {
                CurrentMaterialName = 
                CurrentLineWords[c_n_SecondLineWord];
            }

            if(
                CurrentLineWords[c_n_FirstLineWord] == 
                c_s_MtlColorIntensities 
            )
            {
                //found the "greenscreen" sacrificeColor ignore whatever it was and overwrite it
                //with the color we wanna use
                if(CurrentMaterialName == c_s_SacrificeColorTag)
                {
                    p_MtlMaterialsAndColors.set(CurrentMaterialName, {
                        
                        Red:  
                            p_AdditionalInformation.s_DefaultColor
                            .Red,

                        Green:  
                            p_AdditionalInformation.s_DefaultColor
                            .Green,

                        Blue:   
                            p_AdditionalInformation.s_DefaultColor
                            .Blue
                    }); 
                }
                else
                {
                    p_MtlMaterialsAndColors.set(CurrentMaterialName, {
                        Red:  Number(
                            CurrentLineWords[c_n_SecondLineWord]
                        ) * c_n_PixelColorDeNormalization,

                        Green: Number(
                            CurrentLineWords[c_n_ThirdLineWord]
                        ) * c_n_PixelColorDeNormalization,
                        
                        Blue:  Number(
                            CurrentLineWords[c_n_FourthLineWord]
                        ) * c_n_PixelColorDeNormalization

                    });   
                }
            }


        }

    }

    async LoadFile( 
        p_s_FilePath : string,
        p_Mesh : Mesh,
        p_AdditionalInformation: AdditionalFileInformationInterface
    ) : Promise<void>
    {
        const MtlMaterialsAndColors : Map<string, Pixel> = 
        new Map<string, Pixel>();

        {
           const response = await fetch(p_s_FilePath);
        
            const MeshVertices : Vector3d[] 
            = p_Mesh.GetMeshVertices();
            
            const MeshFaces    : Triangle[] 
            = p_Mesh.GetMeshTriangles();
            
            let MeshColors   : Pixel[]    
            = [];

            let s_ColorPicked : string = "";

            let CurrentColorInUsage : Pixel = {
                Red: 0,
                Green: 0,
                Blue: 0
            }; 

            if (!response.ok)
                throw new 
                Error(`Failed to load MTL: ${response.status}`);

            const fileContent = await response.text();

            const lines = fileContent.split(/\r?\n/);

            for await (const line of lines) 
            {
                const CurrentLineWords = line.split(" ");

                const LineType = 
                CurrentLineWords[c_n_FirstLineWord];
                
                if(LineType == c_s_MtlFile)
                {
                    await this.LoadMtlFile( p_s_FilePath,
                        MtlMaterialsAndColors,
                        p_AdditionalInformation
                    ) 
                }

                if(LineType == c_s_MtlUseMaterial)
                {
                    s_ColorPicked = 
                    CurrentLineWords[c_n_SecondLineWord];

                    const foundColor = 
                    MtlMaterialsAndColors.get(s_ColorPicked);

                    if(!foundColor)
                    {
                        throw new 
                        Error("Color not found after parsed MTL file!") 
                    }
            
                    CurrentColorInUsage = foundColor;
                }

                if(LineType == c_s_vertice)
                {
                    const LineInfo = 
                    line.trim()
                    .substring(
                        c_RestOfLineInfoAfterTypeAndEmptySpace, 
                        line.length)
                    .split(' ');

                    const vertice :Vector3d = 
                    new Vector3d(
                        Number(LineInfo[c_VerticeIndexZero]), 
                        Number(LineInfo[c_VerticeIndexOne]), 
                        Number(LineInfo[c_VerticeIndexTwo])
                    ) 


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

                        if(!CurrentColorInUsage)
                        { 
                            throw new 
                            Error("CurrentColorInUsage is empty!");
                        }

                        MeshColors.push(CurrentColorInUsage);
                    }

                }
            }

            p_Mesh.SetMeshColors(MeshColors);
        }
    }
}