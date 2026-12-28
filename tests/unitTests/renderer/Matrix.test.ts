import  Matrix  from "../../../src/renderer/Matrix";
import  Vector3d  from "../../../src/renderer/Vector3d";
import  type Vector4d  from "../../../src/renderer/Vector4d";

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

describe("GetVector4d", () => {

    describe("Valid 4x4 matrix multiplication", () => {

        test("should multiply a 4x4 identity matrix by a Vector3d", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            for (let i = 0; i < 4; i++) {
                matrix.SetMatrixIndexValue(i, i, 1);
            }

            const point = new Vector3d(2, 3, 4);

            // Act
            const result = matrix.GetVector4d(point);

            // Assert
            expect(result).toEqual({
                x: 2,
                y: 3,
                z: 4,
                w: 1
            });
        });

        test("should correctly multiply a 4x4 matrix by a Vector3d", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            const values = [
                [1, 2, 3, 4],
                [5, 6, 7, 8],
                [9, 10, 11, 12],
                [13, 14, 15, 16]
            ];

            values.forEach((row, y) => {
                row.forEach((value, x) => {
                    matrix.SetMatrixIndexValue(y, x, value);
                });
            });

            const point = new Vector3d(1, 2, 3);

            // Act
            const result = matrix.GetVector4d(point);

            // Assert
            expect(result).toEqual({
                x: 18,
                y: 46,
                z: 74,
                w: 102
            });
        });

        test("should correctly apply translation values", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            const values = [
                [1, 0, 0, 10],
                [0, 1, 0, 20],
                [0, 0, 1, 30],
                [0, 0, 0, 1]
            ];

            values.forEach((row, y) => {
                row.forEach((value, x) => {
                    matrix.SetMatrixIndexValue(y, x, value);
                });
            });

            const point = new Vector3d(1, 2, 3);

            // Act
            const result = matrix.GetVector4d(point);

            // Assert
            expect(result).toEqual({
                x: 11,
                y: 22,
                z: 33,
                w: 1
            });
        });

        test("should correctly handle negative vector values", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 1);
            const point = new Vector3d(-2, -3, -4);

            // Act
            const result = matrix.GetVector4d(point);

            // Assert
            expect(result).toEqual({
                x: -8,
                y: -8,
                z: -8,
                w: -8
            });
        });

        test("should correctly handle a matrix containing zero values", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);
            const point = new Vector3d(5, 10, 15);

            // Act
            const result = matrix.GetVector4d(point);

            // Assert
            expect(result).toEqual({
                x: 0,
                y: 0,
                z: 0,
                w: 0
            });
        });

        test("should correctly calculate the W component", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            matrix.SetMatrixIndexValue(3, 0, 2);
            matrix.SetMatrixIndexValue(3, 1, 3);
            matrix.SetMatrixIndexValue(3, 2, 4);
            matrix.SetMatrixIndexValue(3, 3, 5);

            const point = new Vector3d(1, 2, 3);

            // Act
            const result = matrix.GetVector4d(point);

            // Assert
            expect(result.w).toBe(25);
        });
    });

    describe("Invalid matrix dimensions", () => {

        test("should throw an error when matrix has fewer than 4 rows", () => {
            // Arrange
            const matrix = new Matrix(3, 4, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.GetVector4d(point))
                .toThrow(
                    "Both matrices must be 4x4 for a 4x4 multiplication to occur!"
                );
        });

        test("should throw an error when matrix has fewer than 4 columns", () => {
            // Arrange
            const matrix = new Matrix(4, 3, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.GetVector4d(point))
                .toThrow(
                    "Both matrices must be 4x4 for a 4x4 multiplication to occur!"
                );
        });

        test("should throw an error when matrix is 3x3", () => {
            // Arrange
            const matrix = new Matrix(3, 3, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.GetVector4d(point))
                .toThrow(Error);
        });

        test("should throw an error when matrix has more than 4 rows", () => {
            // Arrange
            const matrix = new Matrix(5, 4, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.GetVector4d(point))
                .toThrow(Error);
        });

        test("should throw an error when matrix has more than 4 columns", () => {
            // Arrange
            const matrix = new Matrix(4, 5, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.GetVector4d(point))
                .toThrow(Error);
        });
    });
});


describe("MovePoint", () => {

    describe("Valid 4x4 matrix transformations", () => {

        test("should return the original point when using an identity matrix", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            for (let i = 0; i < 4; i++) {
                matrix.SetMatrixIndexValue(i, i, 1);
            }

            const point = new Vector3d(2, 3, 4);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(2);
            expect(result.GetY()).toBe(3);
            expect(result.GetZ()).toBe(4);
        });

        test("should correctly apply translation to a point", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            const values = [
                [1, 0, 0, 10],
                [0, 1, 0, 20],
                [0, 0, 1, 30],
                [0, 0, 0, 1]
            ];

            values.forEach((row, y) => {
                row.forEach((value, x) => {
                    matrix.SetMatrixIndexValue(y, x, value);
                });
            });

            const point = new Vector3d(1, 2, 3);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(11);
            expect(result.GetY()).toBe(22);
            expect(result.GetZ()).toBe(33);
        });

        test("should correctly apply scaling to a point", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            matrix.SetMatrixIndexValue(0, 0, 2);
            matrix.SetMatrixIndexValue(1, 1, 3);
            matrix.SetMatrixIndexValue(2, 2, 4);
            matrix.SetMatrixIndexValue(3, 3, 1);

            const point = new Vector3d(2, 3, 4);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(4);
            expect(result.GetY()).toBe(9);
            expect(result.GetZ()).toBe(16);
        });

        test("should correctly handle negative point coordinates", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            for (let i = 0; i < 4; i++) {
                matrix.SetMatrixIndexValue(i, i, 1);
            }

            const point = new Vector3d(-2, -3, -4);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(-2);
            expect(result.GetY()).toBe(-3);
            expect(result.GetZ()).toBe(-4);
        });

        test("should correctly perform perspective division when W is greater than 1", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            matrix.SetMatrixIndexValue(0, 0, 2);
            matrix.SetMatrixIndexValue(1, 1, 4);
            matrix.SetMatrixIndexValue(2, 2, 6);
            matrix.SetMatrixIndexValue(3, 3, 2);

            const point = new Vector3d(2, 2, 2);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(2);
            expect(result.GetY()).toBe(4);
            expect(result.GetZ()).toBe(6);
        });

        test("should correctly perform perspective division when W is less than 1", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            matrix.SetMatrixIndexValue(0, 0, 2);
            matrix.SetMatrixIndexValue(1, 1, 4);
            matrix.SetMatrixIndexValue(2, 2, 6);
            matrix.SetMatrixIndexValue(3, 3, 0.5);

            const point = new Vector3d(2, 2, 2);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(8);
            expect(result.GetY()).toBe(16);
            expect(result.GetZ()).toBe(24);
        });

        test("should correctly handle a matrix with negative values", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            matrix.SetMatrixIndexValue(0, 0, -2);
            matrix.SetMatrixIndexValue(1, 1, -3);
            matrix.SetMatrixIndexValue(2, 2, -4);
            matrix.SetMatrixIndexValue(3, 3, 1);

            const point = new Vector3d(2, 3, 4);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(-4);
            expect(result.GetY()).toBe(-9);
            expect(result.GetZ()).toBe(-16);
        });

        test("should correctly handle a zero matrix", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);
            const point = new Vector3d(2, 3, 4);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBeNaN();
            expect(result.GetY()).toBeNaN();
            expect(result.GetZ()).toBeNaN();
        });

        test("should correctly calculate coordinates using a general 4x4 matrix", () => {
            // Arrange
            const matrix = new Matrix(4, 4, 0);

            const values = [
                [1, 2, 3, 4],
                [5, 6, 7, 8],
                [9, 10, 11, 12],
                [0, 0, 0, 2]
            ];

            values.forEach((row, y) => {
                row.forEach((value, x) => {
                    matrix.SetMatrixIndexValue(y, x, value);
                });
            });

            const point = new Vector3d(1, 2, 3);

            // Act
            const result = matrix.MovePoint(point);

            // Assert
            expect(result.GetX()).toBe(9);
            expect(result.GetY()).toBe(23);
            expect(result.GetZ()).toBe(37);
        });
    });

    describe("Invalid matrix dimensions", () => {

        test("should throw an error when matrix has fewer than 4 rows", () => {
            // Arrange
            const matrix = new Matrix(3, 4, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.MovePoint(point))
                .toThrow(
                    "Both matrices must be 4x4 for a 4x4 multiplication to occur!"
                );
        });

        test("should throw an error when matrix has fewer than 4 columns", () => {
            // Arrange
            const matrix = new Matrix(4, 3, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.MovePoint(point))
                .toThrow(
                    "Both matrices must be 4x4 for a 4x4 multiplication to occur!"
                );
        });

        test("should throw an error when matrix is 3x3", () => {
            // Arrange
            const matrix = new Matrix(3, 3, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.MovePoint(point))
                .toThrow(Error);
        });

        test("should throw an error when matrix has more than 4 rows", () => {
            // Arrange
            const matrix = new Matrix(5, 4, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.MovePoint(point))
                .toThrow(Error);
        });

        test("should throw an error when matrix has more than 4 columns", () => {
            // Arrange
            const matrix = new Matrix(4, 5, 0);
            const point = new Vector3d(1, 2, 3);

            // Act & Assert
            expect(() => matrix.MovePoint(point))
                .toThrow(Error);
        });
    });
});
