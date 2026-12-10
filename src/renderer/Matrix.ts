interface MatrixOperations<T extends number>
{
    GetMatrixRows() : number;
    GetMatrixColumns() : number;

    GetMatrixIndexValue(
        p_n_MatrixColumn : number, p_n_MatrixRow : number) : number;

    SetMatrixIndexValue(
        p_n_MatrixColumn : number, p_n_MatrixRow : number, p_a_Value : number
    ): void;

    CheckMatricesSize( Other : Matrix<number> ) : void;

    //special one to overwrite matrixes MatrixData due to ts not having
    //overwriting for constructors
    LoadMatrixValue( Matrix : number[][] ) : void;

    AddToCurrent(Other : Matrix <number> ) : void;
    AddToNew(Other : Matrix <number> ) : Matrix <number>;

    SubtractToCurrent(Other : Matrix <number> ) : void;
    SubtractToNew( Other : Matrix <number>  ) : Matrix <T>;
    
    DivideToCurrent( Other : Matrix <number> ) : void;
    DivideToNew( Other : Matrix <number>  ) : Matrix<T>;

    MultiplyToCurrent( Other : Matrix <number>  ) : void;
    MultiplyToNew( Other : Matrix <number> ) : Matrix<T>;

    DivideMatrixByScalar( p_n_Scalar : T) : void;

    MultiplyMatrixByScalar (p_n_Scalar : T) : void;

    TransposeMatrix
}


class Matrix <T extends number> implements MatrixOperations<T>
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

    SetMatrixIndexValue(
        p_n_MatrixColumn : number, p_n_MatrixRow : number, p_a_Value : T): void
    {
        this.MatrixData[p_n_MatrixRow][p_n_MatrixColumn] = p_a_Value;
    }

    CheckMatricesSize( Other : Matrix<T> ) : void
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

    AddToCurrent(Other : Matrix <T> ) : void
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

    AddToNew(Other : Matrix <T> ) : Matrix <T>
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
            new Matrix<number>(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    SubtractToCurrent( Other : Matrix <number> ) : void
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

    SubtractToNew( Other : Matrix <number> ) : Matrix <T>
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
            new Matrix<number>(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    DivideToCurrent( Other : Matrix <number> ) : void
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

    DivideToNew( Other : Matrix <number>  ) : Matrix<T>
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
            new Matrix<number>(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    MultiplyToCurrent( Other : Matrix <number>  ) : void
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

    MultiplyToNew( Other : Matrix <number> ) : Matrix<T>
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
            new Matrix<number>(this.GetMatrixRows(), this.GetMatrixRows(), 0);

        this.LoadMatrixValue(NewMatrix);

        return Result;
    }

    DivideMatrixByScalar( p_n_Scalar : T) : void
    {
        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] /= p_n_Scalar;
            }
        }
    }

    MultiplyMatrixByScalar( p_n_Scalar : T) : void
    {
        for(let y = 0 ; y < this.GetMatrixRows(); y++)
        {
            for(let x = 0; x < this.GetMatrixColumns(); x++)
            {
                this.MatrixData[y][x] *= p_n_Scalar;
            }
        }
    }

}