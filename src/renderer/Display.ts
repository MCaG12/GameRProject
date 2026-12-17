import type Pixel from "./interface/Pixel";
import type Vector4d from "./interface/Vector4d";

interface DisplayOperations
{
    GetPixelBuffer() :Pixel[];

    PaintPixelBufferPoint
    (
        p_n_X : number, 
        p_n_Y : number,
        p_PixelColor : Pixel
    ) : void;

    PutPointToScreen( p_Point: Vector4d ) : number[]

    DrawTriangleInScreen
    (
        p_n_TriangeOneX : number,
        p_n_TriangeOneY : number,
        p_n_TriangeTwoX : number,
        p_n_TriangeTwoY : number,
        p_n_TriangeThreeX : number,
        p_n_TriangeThreeY : number,
        p_PixelColor : Pixel
    ) : void
};

export default class Display implements DisplayOperations
{
    private Width : number;
    private Height : number;
    private PixelBuffer :Pixel[];
    private DepthBuffer :number[];

    constructor
    ( 
        p_n_Width : number, 
        p_n_Height : number, 
        p_DefaultPixelColor : Pixel
    )
    {
        this.Width = p_n_Width;
        this.Height = p_n_Height;

        this.PixelBuffer = 
            Array.from( 
                {length: p_n_Width * p_n_Height }, 
                () => p_DefaultPixelColor
            );

        this.DepthBuffer = 
            Array.from( 
                {length: p_n_Width * p_n_Height }, 
                () => Number.MAX_SAFE_INTEGER
            );
    }

    GetPixelBuffer()
    {
        return this.PixelBuffer;
    }

    PaintPixelBufferPoint
    (
        p_n_X : number, 
        p_n_Y : number,
        p_PixelColor : Pixel
    ) : void
    {
        if
        (
            (p_n_X < 0 || p_n_X >= this.Width) || 
            (p_n_Y < 0 || p_n_Y >= this.Height)
        )
        {
            throw new 
            Error(`Invalid Coordinates informed! X: ${p_n_X} Y: ${p_n_Y} ` )
        }

        this.PixelBuffer
        [(this.Width * p_n_Y) + p_n_X] = p_PixelColor;
    }

    DrawTriangleInScreen
    (
        p_n_TriangeOneX : number,
        p_n_TriangeOneY : number,
        p_n_TriangeTwoX : number,
        p_n_TriangeTwoY : number,
        p_n_TriangeThreeX : number,
        p_n_TriangeThreeY : number,
        p_PixelColor : Pixel
    ) : void
    {
        this.PixelBuffer
        [(this.Width * p_n_TriangeOneY) + p_n_TriangeOneX] = p_PixelColor;

        this.PixelBuffer
        [(this.Width * p_n_TriangeTwoY) + p_n_TriangeTwoX] = p_PixelColor;

        this.PixelBuffer
        [(this.Width * p_n_TriangeThreeY) + p_n_TriangeThreeX] = p_PixelColor;
    }

    PutPointToScreen( p_Point: Vector4d ) : number[]
    {
        const normalizedX = (p_Point.x / p_Point.w);
        const normalizedY = (p_Point.y / p_Point.w);

        return [normalizedX * this.Width , normalizedY * this.Height]
    }

};