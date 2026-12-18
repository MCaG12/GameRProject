import type Pixel from "./interface/Pixel";
import type Vector4d from "./interface/Vector4d";

const c_n_SlopeUp = 1;
const c_n_SlopeDown = -1;

interface DisplayOperations
{
    GetPixelBuffer() :Pixel[];

    ClearPixelBuffer() : void;

    PaintPixelBufferPoint
    (
        p_n_X : number, 
        p_n_Y : number,
        p_PixelColor : Pixel
    ) : void;

    PutPointToScreen( p_Point: Vector4d ) : number[];



    DrawDotsInScreen
    (
        p_n_TriangeOneX : number,
        p_n_TriangeOneY : number,
        p_n_TriangeTwoX : number,
        p_n_TriangeTwoY : number,
        p_n_TriangeThreeX : number,
        p_n_TriangeThreeY : number,
        p_PixelColor : Pixel
    ) : void;

    DrawLineInScreen
    (
        p_n_PointOneX : number,
        p_n_PointOneY : number,
        p_n_PointTwoX : number,
        p_n_PointTwoY : number,
        p_PixelColor : Pixel
    ) : void;

    DrawRasterizedTriangle
    (
        p_n_TriangeOneX : number,
        p_n_TriangeOneY : number,
        p_n_TriangeTwoX : number,
        p_n_TriangeTwoY : number,
        p_n_TriangeThreeX : number,
        p_n_TriangeThreeY : number,
        p_PixelColor : Pixel
    ) : void;
};

export default class Display implements DisplayOperations
{
    private Width : number;
    private Height : number;
    private PixelBuffer :Pixel[];
    private DepthBuffer :number[];
    private DefaultPixelColor :Pixel;

    constructor
    ( 
        p_n_Width : number, 
        p_n_Height : number, 
        p_DefaultPixelColor : Pixel
    )
    {
        this.Width = p_n_Width;
        this.Height = p_n_Height;
        this.DefaultPixelColor = p_DefaultPixelColor;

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
            return;
        }

        this.PixelBuffer
        [(this.Width * p_n_Y) + p_n_X] = p_PixelColor;
    }

    DrawDotsInScreen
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
        if (
            p_n_TriangeOneX >= 0 && p_n_TriangeOneX < this.Width &&
            p_n_TriangeOneY >= 0 && p_n_TriangeOneY < this.Height
        )
        {
            this.PixelBuffer
            [(this.Width * Math.floor(p_n_TriangeOneY)) + Math.floor(p_n_TriangeOneX)] = p_PixelColor;
        }

        if (
            p_n_TriangeTwoX >= 0 && p_n_TriangeTwoX < this.Width &&
            p_n_TriangeTwoY >= 0 && p_n_TriangeTwoY < this.Height
        )
        {
            this.PixelBuffer
            [(this.Width * Math.floor(p_n_TriangeTwoY)) + Math.floor(p_n_TriangeTwoX)] = p_PixelColor;
        }

        if (
            p_n_TriangeThreeX >= 0 && p_n_TriangeThreeX < this.Width &&
            p_n_TriangeThreeY >= 0 && p_n_TriangeThreeY < this.Height
        )
        {
            this.PixelBuffer
            [(this.Width * Math.floor(p_n_TriangeThreeY) + 0.5) + Math.floor(p_n_TriangeThreeX)] = p_PixelColor;
        }
    }

    PutPointToScreen( p_Point: Vector4d ) : number[]
    {
        const normalizedX = (p_Point.x / p_Point.w);
        const normalizedY = (p_Point.y / p_Point.w);

        const resultX = ( (normalizedX + 1) / 2) * this.Width;
        const resultY = ( (1 - normalizedY) / 2) * this.Height;

        return [resultX, resultY];
    }

    ClearPixelBuffer() : void
    {
        this.PixelBuffer.fill(this.DefaultPixelColor, 0, this.PixelBuffer.length)
    }

    DrawLineInScreen
    (
        p_n_PointOneX : number,
        p_n_PointOneY : number,
        p_n_PointTwoX : number,
        p_n_PointTwoY : number,
        p_PixelColor : Pixel
    ) : void
    {
        if (
            !Number.isFinite(p_n_PointOneX) ||
            !Number.isFinite(p_n_PointOneY) ||
            !Number.isFinite(p_n_PointTwoX) ||
            !Number.isFinite(p_n_PointTwoY)
        ) {
            return;
        }

        let PointOneX = Math.round(p_n_PointOneX);
        let PointTwoX = Math.round(p_n_PointTwoX);
        let PointOneY = Math.round(p_n_PointOneY);
        let PointTwoY = Math.round(p_n_PointTwoY);

        const DirectionX :number = Math.abs(PointTwoX - PointOneX);
        const SlopeX : number = PointOneX < PointTwoX 
                                ? c_n_SlopeUp : c_n_SlopeDown;

        const DirectionY :number = -Math.abs(PointTwoY - PointOneY);
        const SlopeY : number = PointOneY < PointTwoY 
                                ? c_n_SlopeUp : c_n_SlopeDown;

        let correction : number = DirectionX + DirectionY;

        while( (PointOneX != PointTwoX || 
                 PointOneY != PointTwoY) )
        {

            this.
            PaintPixelBufferPoint(PointOneX, PointOneY,p_PixelColor)    
            const CorrectionTwo = correction * 2;

            if( CorrectionTwo >= DirectionY)
            {
                correction += DirectionY;
                PointOneX += SlopeX;
            }

            if( CorrectionTwo <= DirectionX)
            {
                correction += DirectionX;
                PointOneY += SlopeY;
            }

        }
    }

    Edge
    (
        p_n_TriangeOneX : number,
        p_n_TriangeOneY : number,
        p_n_TriangeTwoX : number,
        p_n_TriangeTwoY : number,
        p_n_TriangeThreeX : number,
        p_n_TriangeThreeY : number,
    ) : number
    {
        return ( 
            (p_n_TriangeThreeX - p_n_TriangeOneX) * 
            (p_n_TriangeTwoY - p_n_TriangeOneY) ) - 
        (   (p_n_TriangeThreeY - p_n_TriangeOneY) * 
            (p_n_TriangeTwoX - p_n_TriangeOneX) );
    }

    DrawRasterizedTriangle
    (
        p_n_TriangeOneX : number,
        p_n_TriangeOneY : number,
        p_n_TriangeTwoX : number,
        p_n_TriangeTwoY : number,
        p_n_TriangeThreeX : number,
        p_n_TriangeThreeY : number,
        p_PixelColor : Pixel,

    ) : void
    {

        const MinX : number = 
        Math.max
        (
            0,
            Math.floor(Math.min
            (
                p_n_TriangeOneX, 
                p_n_TriangeTwoX,
                p_n_TriangeThreeX
            ))
        )

        const MaxX : number = 
        Math.min
        (
            this.Width - 1,
            Math.floor(Math.max
            (
                p_n_TriangeOneX, 
                p_n_TriangeTwoX,
                p_n_TriangeThreeX
            ))
        )

        const MinY : number =  
        Math.max
        (
            0,
            Math.floor(Math.min
            (
                p_n_TriangeOneY, 
                p_n_TriangeTwoY,
                p_n_TriangeThreeY
            ))
        )

        const MaxY : number = 
        Math.min
        (
            this.Height - 1,
            Math.floor(Math.max
            (
                p_n_TriangeOneY, 
                p_n_TriangeTwoY,
                p_n_TriangeThreeY
            ))
        )

        const Area : number = 
        this.Edge(
            p_n_TriangeOneX, 
            p_n_TriangeOneY, 
            p_n_TriangeTwoX, 
            p_n_TriangeTwoY, 
            p_n_TriangeThreeX,
            p_n_TriangeThreeY
        )

        if (Area == 0) return;

        for(let Row = MinY; Row <= MaxY; Row++)
        {
            for(let Column = MinX; Column <= MaxX; Column++)
            {
                const pointX : number = (Column + 0.5);
                const pointY : number = (Column + 0.5);

                const wFaceOne : number
                = this.Edge(
                    p_n_TriangeOneX, 
                    p_n_TriangeOneY, 
                    p_n_TriangeTwoX, 
                    p_n_TriangeTwoY, 
                    p_n_TriangeThreeX,
                    p_n_TriangeThreeY
                )
                const wFaceTwo : number
                = this.Edge(
                    p_n_TriangeOneX, 
                    p_n_TriangeOneY, 
                    p_n_TriangeTwoX, 
                    p_n_TriangeTwoY, 
                    p_n_TriangeThreeX,
                    p_n_TriangeThreeY
                )
                const wFaceThree : number
                = this.Edge(
                    p_n_TriangeOneX, 
                    p_n_TriangeOneY, 
                    p_n_TriangeTwoX, 
                    p_n_TriangeTwoY, 
                    p_n_TriangeThreeX,
                    p_n_TriangeThreeY
                ) 

                if 
                (   (wFaceOne >= 0 && 
                     wFaceTwo >= 0 && 
                     wFaceThree >= 0)
                    || 
                    (wFaceOne <= 0 && 
                     wFaceTwo <= 0 && 
                     wFaceThree <= 0)
                )
                {
                    
                    this.PixelBuffer[(this.Width * Row) + Column] = p_PixelColor;
                }
            }   
        }
    }

};