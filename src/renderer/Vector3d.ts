const c_i_XIndex = 0;
const c_i_YIndex = 1;
const c_i_ZIndex = 2;

class Vector3d
{
    private Vec : [number, number, number];

    constructor(p_n_X : number, p_n_Y : number, p_n_Z : number)
    {
        this.Vec = [p_n_X, p_n_Y, p_n_Z];
    }

    GetX() : number 
    {
        return this.Vec[c_i_XIndex];
    }

    GetY() : number
    {
        return this.Vec[c_i_YIndex];
    }

    GetZ() : number 
    {
        return this.Vec[c_i_ZIndex];
    }

    SetX(p_n_NewXValue : number) : void 
    {
        this.Vec[c_i_XIndex] = p_n_NewXValue;
    }

    SetY(p_n_NewYValue : number) : void
    {
        this.Vec[c_i_YIndex] = p_n_NewYValue;
    }

    SetZ(p_n_NewZValue : number) : void 
    {
        this.Vec[c_i_ZIndex] = p_n_NewZValue;
    }

    AddToCurrent(Other : Vector3d) : void
    {
        let Result : [number,number,number]; 
        Result = [ ( this.GetX() + Other.GetX() ) , ( this.GetY() + Other.GetY() ) , ( this.GetZ() + Other.GetZ() ) ];
        this.Vec = Result;
    }

    AddToNew(Other : Vector3d) : Vector3d
    {
        let SumResult : [number,number,number]; 

        SumResult = [ ( this.GetX() + Other.GetX() ) , ( this.GetY() + Other.GetY() ) , ( this.GetZ() + Other.GetZ() ) ];

        const Result = new Vector3d
        (
            SumResult[c_i_XIndex], 
            SumResult[c_i_YIndex], 
            SumResult[c_i_ZIndex]
        );

        return Result;
    }

    SubtractToCurrent(Other : Vector3d) : void
    {
        let Result : [number,number,number]; 
        Result = [ ( this.GetX() - Other.GetX() ) , ( this.GetY() - Other.GetY() ) , ( this.GetZ() - Other.GetZ() ) ];
        this.Vec = Result;
    }


    SubtractToNew(Other : Vector3d) : Vector3d
    {
        let SubtractResult : [number,number,number]; 

        SubtractResult = [ ( this.GetX() - Other.GetX() ) , ( this.GetY() - Other.GetY() ) , ( this.GetZ() - Other.GetZ() ) ];

        const Result = new Vector3d
        (
            SubtractResult[c_i_XIndex], 
            SubtractResult[c_i_YIndex], 
            SubtractResult[c_i_ZIndex]
        );

        return Result;
    }

    MultiplyToCurrent(Other : Vector3d) : void
    {
        let Result : [number,number,number]; 
        Result = [ ( this.GetX() * Other.GetX() ) , ( this.GetY() * Other.GetY() ) , ( this.GetZ() * Other.GetZ() ) ];
        this.Vec = Result;
    }


    MultiplyToNew(Other : Vector3d) : Vector3d
    {
        let MultiplyResult : [number,number,number]; 

        MultiplyResult = [ ( this.GetX() * Other.GetX() ) , ( this.GetY() * Other.GetY() ) , ( this.GetZ() * Other.GetZ() ) ];

        const Result = new Vector3d
        (
            MultiplyResult[c_i_XIndex], 
            MultiplyResult[c_i_YIndex], 
            MultiplyResult[c_i_ZIndex]
        );

        return Result;
    }

    DivideToCurrent(Other : Vector3d) : void
    {
        let Result : [number,number,number]; 
        Result = [ ( this.GetX() / Other.GetX() ) , ( this.GetY() / Other.GetY() ) , ( this.GetZ() / Other.GetZ() ) ];
        this.Vec = Result;
    }


    DivideToNew(Other : Vector3d) : Vector3d
    {
        let DivideResult : [number,number,number]; 

        DivideResult = [ ( this.GetX() / Other.GetX() ) , ( this.GetY() / Other.GetY() ) , ( this.GetZ() / Other.GetZ() ) ];

        const Result = new Vector3d
        (
            DivideResult[c_i_XIndex], 
            DivideResult[c_i_YIndex], 
            DivideResult[c_i_ZIndex]
        );

        return Result;
    }

    invertVector() : void
    {
        let InvertedResult : [number,number,number];
        InvertedResult = [ this.GetX() * -1 , this.GetY() * -1 , this.GetZ() * -1 ];
        this.Vec = InvertedResult
    }

    compareVector(Other : Vector3d) : boolean
    {
        return ( ( this.GetX() == Other.GetX() ) && ( this.GetY() == Other.GetY() ) && ( this.GetZ() == Other.GetZ() ) );
    }

    GetVectorLength() : number
    {
        return Math.sqrt( (this.GetX() * this.GetX())  + (this.GetY() * this.GetY()) + (this.GetZ() * this.GetZ()) );
    }

    NormalizeVector () : void
    {
        const n_VectorLength = this.GetVectorLength();

        let NormalizedResult : [number,number,number];

        NormalizedResult = [ this.GetX() /n_VectorLength , this.GetY() /n_VectorLength , this.GetZ() /n_VectorLength ];

        this.Vec = NormalizedResult;
    }

    

}