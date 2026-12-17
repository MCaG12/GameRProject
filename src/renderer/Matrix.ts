import Vector3d from "./Vector3d";
import type Vector4d from "./interface/Vector4d";


interface MatrixOperations
{
    GetMatrixRows() : number;
    GetMatrixColumns() : number;

    GetMatrixIndexValue(
        p_n_MatrixRow : number, p_n_MatrixColumn : number) : number;

    SetMatrixIndexValue(
        p_n_MatrixRow : number, p_n_MatrixColumn : number, p_a_Value : number
    ): void;

    CheckMatricesSize( Other : Matrix) : void;

    //special one to overwrite matrixes MatrixData due to ts not having
    //overwriting for constructors
    LoadMatrixValue( Matrix : number[][] ) : void;

    AddToCurrent(Other : Matrix ) : void;
    AddToNew(Other : Matrix ) : Matrix;

    SubtractToCurrent(Other : Matrix ) : void;
    SubtractToNew( Other : Matrix  ) : Matrix;
    
    DivideToCurrent( Other : Matrix ) : void;
    DivideToNew( Other : Matrix  ) : Matrix;

    MultiplyToCurrent( Other : Matrix  ) : void;
    MultiplyToNew( Other : Matrix ) : Matrix;

    DivideMatrixByScalar( p_n_Scalar : number) : void;

    MultiplyMatrixByScalar (p_n_Scalar : number) : void;

    TransposeMatrix() : void;
    InverseMatrix()   : void;

    Multiply4x4Matrices( Other : Matrix ) : Matrix;
    MovePoint ( Point : Vector3d ) : Vector3d;
    GetVector4d ( Point : Vector3d ) :Vector4d;

}


export default class Matrix implements MatrixOperations
{
   
    private MatrixRows : number;
    private MatrixColumns : number;
    private MatrixData : number[][] = [];

    constructor
    (
        p_n_MatrixRows : number , 
        p_n_MatrixColumns : number, 
        p_t_defaultValue: number
    )
    {
        this.MatrixRows    =  p_n_MatrixRows;
        this.MatrixColumns = p_n_MatrixColumns;

        for(let y = 0 ; y < p_n_MatrixRows; y++)
        {
            this.MatrixData[y] = new Array<number>(p_n_MatrixColumns);
            for(let x = 0; x < p_n_MatrixColumns; x++)
            {
                this.MatrixData[y][x] = p_t_defaultValue;
            }
        }
    }

    GetMatrixRows() : number 
    {
        return this.MatrixRows;
    }

    GetMatrixColumns() : number 
    {
        return this.MatrixColumns;
    }

    GetMatrixIndexValue(
        p_n_MatrixRow : number, p_n_MatrixColumn : number) : number
    {
        return this.MatrixData[p_n_MatrixRow][p_n_MatrixColumn];
    };

    SetMatrixIndexValue
    (
        p_n_MatrixRow : number, p_n_MatrixColumn : number, p_a_Value : number
    ): void
    {
        this.MatrixData[p_n_MatrixRow][p_n_MatrixColumn] = p_a_Value;
    }

    CheckMatricesSize( Other : Matrix ) : void
    {
        if( 
            ( this.GetMatrixColumns() != Other.GetMatrixColumns() ) ||
            ( this.GetMatrixRows() != Other.GetMatrixRows() )
        )
        {
            throw new Error("Matrices must have the same dimensions!")
        }
    }

    LoadMatrixValue( Matrix : number[][] ) : void
    {
        this.MatrixData = Matrix;
    }

    AddToCurrent(Other : Matrix ) : void
    {   
        this.CheckMatricesSize(Other);

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] += Other.GetMatrixIndexValue(y , x);
            }
        }
    }

    AddToNew(Other : Matrix  ) : Matrix 
    {
        this.CheckMatricesSize(Other);

        let NewMatrix : number[][] = [];

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            NewMatrix[y] = new Array<number>(this.GetMatrixColumns());
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                NewMatrix[y][x] = 
                (
                    this.GetMatrixIndexValue(y, x) + 
                    Other.GetMatrixIndexValue(y, x)
                );
            }
        }

        const Result = 
            new Matrix(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    SubtractToCurrent( Other : Matrix ) : void
    {   
        this.CheckMatricesSize(Other);

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] -= Other.GetMatrixIndexValue(y, x);
            }
        }
    }

    SubtractToNew( Other : Matrix ) : Matrix
    {
        this.CheckMatricesSize(Other);

        let NewMatrix : number[][] = [];

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            NewMatrix[y] = new Array<number>(this.GetMatrixColumns());
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                NewMatrix[y][x] = 
                (
                    this.GetMatrixIndexValue(y, x) -
                    Other.GetMatrixIndexValue(y, x)
                );
            }
        }

        const Result = 
            new Matrix(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    DivideToCurrent( Other : Matrix ) : void
    {   
        this.CheckMatricesSize(Other);

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] /= Other.GetMatrixIndexValue(y, x);
            }
        }
    }

    DivideToNew( Other : Matrix  ) : Matrix
    {
        this.CheckMatricesSize(Other);

        let NewMatrix : number[][] = [];

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            NewMatrix[y] = new Array<number>(this.GetMatrixColumns());
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                NewMatrix[y][x] = 
                (
                    this.GetMatrixIndexValue(y , x) /
                    Other.GetMatrixIndexValue(y , x)
                );
            }
        }

        const Result = 
            new Matrix(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    MultiplyToCurrent( Other : Matrix  ) : void
    {   
        this.CheckMatricesSize(Other);

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] *= Other.GetMatrixIndexValue(y, x);
            }
        }
    }

    MultiplyToNew( Other : Matrix ) : Matrix
    {
        this.CheckMatricesSize(Other);

        let NewMatrix : number[][] = [];

        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            NewMatrix[y] = new Array<number>(this.GetMatrixColumns());
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                NewMatrix[y][x] = 
                (
                    this.GetMatrixIndexValue(y , x) *
                    Other.GetMatrixIndexValue(y , x)
                );
            }
        }

        const Result = 
            new Matrix(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    DivideMatrixByScalar( p_n_Scalar : number) : void
    {
        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] /= p_n_Scalar;
            }
        }
    }

    MultiplyMatrixByScalar( p_n_Scalar : number) : void
    {
        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] *= p_n_Scalar;
            }
        }
    }

    TransposeMatrix() : void
    {
        const TransposedRows    = this.GetMatrixColumns();
        const TransposedColumns = this.GetMatrixRows();

        let TransposedMatrix : number[][] = 
            Array.from
            (
                { length: TransposedRows}, 
                () => new Array(TransposedColumns).fill(0)
            );
        
        for( let y = 0; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                TransposedMatrix[x][y] = this.GetMatrixIndexValue(y,x);
            }
        }

        this.MatrixRows    = TransposedRows;
        this.MatrixColumns = TransposedColumns;
        this.MatrixData    = TransposedMatrix;

    }

    InverseMatrix()   : void
    {
        for(let y = 0; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.SetMatrixIndexValue
                (   y, x, 
                    ( this.GetMatrixIndexValue(y, x) * -1 )
                )
            }   
        }
    }

    Multiply4x4Matrices( Other : Matrix ) : Matrix
    {
        //ENSURE THE MATRICES ARE 4X4
        if
        ( 
            (this.GetMatrixColumns() != 4 && this.GetMatrixRows() != 4) && 
            (Other.GetMatrixColumns() != 4 && Other.GetMatrixRows() != 4 )
        )
        {
            throw new Error
            ("Both matrices must be 4x4 for a 4x4 multiplication to occur!")
        }

        let MultipliedMatrix :number[][] = 
        Array.from(
            { length: 4}, 
            () => new Array<number>(4).fill(0)
        );

        for(let y = 0; y < 4; y++)
        {
            for( let x = 0; x < 4; x++)
            {
                let Sum : number = 0;
                for (let k = 0; k < 4; k++) 
                {
                    Sum +=  
                        (
                            this.GetMatrixIndexValue(y,k) * 
                            Other.GetMatrixIndexValue(k,x)
                        );
                    MultipliedMatrix[y][x]  = Sum;
                }
            }   
            
        }

        let Result : Matrix = new Matrix(4,4,0);
        Result.LoadMatrixValue(MultipliedMatrix);

        return Result;
    }

    MovePoint ( Point : Vector3d ) : Vector3d
    {
        //ENSURE MATRIX IS 4x4
        if
        ( 
            (this.GetMatrixColumns() != 4 || this.GetMatrixRows() != 4) 
        )
        {
            throw new Error
            ("Both matrices must be 4x4 for a 4x4 multiplication to occur!")
        }
        
        const X = 
        (this.GetMatrixIndexValue(0,0) * Point.GetX()) + (this.GetMatrixIndexValue(0,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(0,2) * Point.GetZ()) + (this.GetMatrixIndexValue(0,3) * 1);

        const Y = 
        (this.GetMatrixIndexValue(1,0) * Point.GetX()) + (this.GetMatrixIndexValue(1,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(1,2)* Point.GetZ()) + (this.GetMatrixIndexValue(1,3) * 1);

        const Z =
        (this.GetMatrixIndexValue(2,0) * Point.GetX()) + (this.GetMatrixIndexValue(2,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(2,2) * Point.GetZ()) + (this.GetMatrixIndexValue(2,3) * 1);

        const W = 
        (this.GetMatrixIndexValue(3,0) * Point.GetX()) + (this.GetMatrixIndexValue(3,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(3,2) * Point.GetZ()) + (this.GetMatrixIndexValue(3,3) * 1);
    
        const result : Vector3d = new Vector3d( X/W, Y/W, Z/W );

        return result;
    }

    GetVector4d ( Point : Vector3d ) :Vector4d
    {
        //ENSURE MATRIX IS 4x4
        if
        ( 
            (this.GetMatrixColumns() != 4 || this.GetMatrixRows() != 4) 
        )
        {
            throw new Error
            ("Both matrices must be 4x4 for a 4x4 multiplication to occur!")
        }

        const X = 
        (this.GetMatrixIndexValue(0,0) * Point.GetX()) + (this.GetMatrixIndexValue(0,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(0,2) * Point.GetZ()) + (this.GetMatrixIndexValue(0,3) * 1);

        const Y = 
        (this.GetMatrixIndexValue(1,0) * Point.GetX()) + (this.GetMatrixIndexValue(1,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(1,2)* Point.GetZ()) + (this.GetMatrixIndexValue(1,3) * 1);

        const Z =
        (this.GetMatrixIndexValue(2,0) * Point.GetX()) + (this.GetMatrixIndexValue(2,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(2,2) * Point.GetZ()) + (this.GetMatrixIndexValue(2,3) * 1);

        const W = 
        (this.GetMatrixIndexValue(3,0) * Point.GetX()) + (this.GetMatrixIndexValue(3,1) * Point.GetY()) +  
        (this.GetMatrixIndexValue(3,2) * Point.GetZ()) + (this.GetMatrixIndexValue(3,3) * 1);

        const result : Vector4d = { x: X, y: Y, z: Z, w: W};
        
        return result;
    }

}