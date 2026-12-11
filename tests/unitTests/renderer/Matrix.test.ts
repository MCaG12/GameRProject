import  Matrix  from "../../../src/renderer/Matrix";

describe('TransposeMatrix()', () => {

    test('should transpose a 2x3 matrix correctly', () => {
        const matrix = new Matrix(2, 3, 0);

        matrix.MatrixData = [
            [1, 2, 3],
            [4, 5, 6]
        ];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [1, 4],
            [2, 5],
            [3, 6]
        ]);

        expect(matrix.MatrixRows).toBe(3);
        expect(matrix.MatrixColumns).toBe(2);
    });

    test('should transpose a 3x2 matrix correctly', () => {
        const matrix = new Matrix(3, 2, 0);

        matrix.MatrixData = [
            [1, 2],
            [3, 4],
            [5, 6]
        ];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [1, 3, 5],
            [2, 4, 6]
        ]);

        expect(matrix.MatrixRows).toBe(2);
        expect(matrix.MatrixColumns).toBe(3);
    });

    test('should transpose a square matrix correctly', () => {
        const matrix = new Matrix(3, 3, 0);

        matrix.MatrixData = [
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9]
        ];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [1, 4, 7],
            [2, 5, 8],
            [3, 6, 9]
        ]);

        expect(matrix.MatrixRows).toBe(3);
        expect(matrix.MatrixColumns).toBe(3);
    });

    test('should transpose a matrix containing negative numbers', () => {
        const matrix = new Matrix(2, 2, 0);

        matrix.MatrixData = [
            [-1, -2],
            [-3, -4]
        ];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [-1, -3],
            [-2, -4]
        ]);
    });

    test('should transpose a matrix containing zeros', () => {
        const matrix = new Matrix(2, 3, 0);

        matrix.MatrixData = [
            [0, 0, 1],
            [2, 0, 0]
        ];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [0, 2],
            [0, 0],
            [1, 0]
        ]);
    });

    test('should correctly transpose a matrix initialized with default values', () => {
        const matrix = new Matrix(2, 3, 5);

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [5, 5],
            [5, 5],
            [5, 5]
        ]);

        expect(matrix.MatrixRows).toBe(3);
        expect(matrix.MatrixColumns).toBe(2);
    });

    test('should preserve matrix dimensions when transposing a 1x1 matrix', () => {
        const matrix = new Matrix(1, 1, 10);

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([[10]]);
        expect(matrix.MatrixRows).toBe(1);
        expect(matrix.MatrixColumns).toBe(1);
    });

    test('should transpose a single-row matrix correctly', () => {
        const matrix = new Matrix(1, 3, 0);

        matrix.MatrixData = [[1, 2, 3]];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([
            [1],
            [2],
            [3]
        ]);

        expect(matrix.MatrixRows).toBe(3);
        expect(matrix.MatrixColumns).toBe(1);
    });

    test('should transpose a single-column matrix correctly', () => {
        const matrix = new Matrix(3, 1, 0);

        matrix.MatrixData = [
            [1],
            [2],
            [3]
        ];

        matrix.TransposeMatrix();

        expect(matrix.MatrixData).toEqual([[1, 2, 3]]);

        expect(matrix.MatrixRows).toBe(1);
        expect(matrix.MatrixColumns).toBe(3);
    });
});


describe('Multiply4x4Matrices()', () => {

    test('should multiply two 4x4 matrices correctly', () => {
        const matrixA = new Matrix(4, 4, 0);
        const matrixB = new Matrix(4, 4, 0);

        matrixA.MatrixData = [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
            [9, 10, 11, 12],
            [13, 14, 15, 16]
        ];

        matrixB.MatrixData = [
            [16, 15, 14, 13],
            [12, 11, 10, 9],
            [8, 7, 6, 5],
            [4, 3, 2, 1]
        ];

        const result = matrixA.Multiply4x4Matrices(matrixB);

        expect(result.MatrixData).toEqual([
            [80, 70, 60, 50],
            [240, 214, 188, 162],
            [400, 358, 316, 274],
            [560, 502, 444, 386]
        ]);

        expect(result.MatrixRows).toBe(4);
        expect(result.MatrixColumns).toBe(4);
    });

    test('should return the original matrix when multiplied by an identity matrix', () => {
        const matrixA = new Matrix(4, 4, 0);
        const identity = new Matrix(4, 4, 0);

        matrixA.MatrixData = [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
            [9, 10, 11, 12],
            [13, 14, 15, 16]
        ];

        identity.MatrixData = [
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, 1]
        ];

        const result = matrixA.Multiply4x4Matrices(identity);

        expect(result.MatrixData).toEqual(matrixA.MatrixData);
    });

    test('should return the identity matrix when multiplying an identity matrix by itself', () => {
        const matrixA = new Matrix(4, 4, 0);
        const matrixB = new Matrix(4, 4, 0);

        const identity = [
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, 1]
        ];

        matrixA.MatrixData = identity;
        matrixB.MatrixData = identity;

        const result = matrixA.Multiply4x4Matrices(matrixB);

        expect(result.MatrixData).toEqual(identity);
    });

    test('should return a zero matrix when multiplying by a zero matrix', () => {
        const matrixA = new Matrix(4, 4, 0);
        const matrixB = new Matrix(4, 4, 0);

        matrixA.MatrixData = [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
            [9, 10, 11, 12],
            [13, 14, 15, 16]
        ];

        const result = matrixA.Multiply4x4Matrices(matrixB);

        expect(result.MatrixData).toEqual([
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ]);
    });

    test('should correctly multiply matrices containing negative numbers', () => {
        const matrixA = new Matrix(4, 4, 0);
        const matrixB = new Matrix(4, 4, 0);

        matrixA.MatrixData = [
            [-1, 2, -3, 4],
            [5, -6, 7, -8],
            [-9, 10, -11, 12],
            [13, -14, 15, -16]
        ];

        matrixB.MatrixData = [
            [1, 0, 0, 0],
            [0, -1, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, -1]
        ];

        const result = matrixA.Multiply4x4Matrices(matrixB);

        expect(result.MatrixData).toEqual([
            [-1, -2, -3, -4],
            [5, 6, 7, 8],
            [-9, -10, -11, -12],
            [13, 14, 15, 16]
        ]);
    });

    test('should correctly multiply matrices containing decimal values', () => {
        const matrixA = new Matrix(4, 4, 0);
        const matrixB = new Matrix(4, 4, 0);

        matrixA.MatrixData = [
            [0.5, 1.5, 0, 0],
            [0, 0.5, 1.5, 0],
            [0, 0, 0.5, 1.5],
            [1.5, 0, 0, 0.5]
        ];

        matrixB.MatrixData = [
            [2, 0, 0, 0],
            [0, 2, 0, 0],
            [0, 0, 2, 0],
            [0, 0, 0, 2]
        ];

        const result = matrixA.Multiply4x4Matrices(matrixB);

        expect(result.MatrixData).toEqual([
            [1, 3, 0, 0],
            [0, 1, 3, 0],
            [0, 0, 1, 3],
            [3, 0, 0, 1]
        ]);
    });

    test('should not modify the original matrices', () => {
        const matrixA = new Matrix(4, 4, 0);
        const matrixB = new Matrix(4, 4, 0);

        matrixA.MatrixData = [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
            [9, 10, 11, 12],
            [13, 14, 15, 16]
        ];

        matrixB.MatrixData = [
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, 1]
        ];

        const originalA = structuredClone(matrixA.MatrixData);
        const originalB = structuredClone(matrixB.MatrixData);

        matrixA.Multiply4x4Matrices(matrixB);

        expect(matrixA.MatrixData).toEqual(originalA);
        expect(matrixB.MatrixData).toEqual(originalB);
    });

    test('should return a new Matrix instance', () => {
        const matrixA = new Matrix(4, 4, 1);
        const matrixB = new Matrix(4, 4, 1);

        const result = matrixA.Multiply4x4Matrices(matrixB);

        expect(result).toBeInstanceOf(Matrix);
        expect(result).not.toBe(matrixA);
        expect(result).not.toBe(matrixB);
    });

});
