import  Vector3d  from "../../../src/renderer/Vector3d";

// Helper used to compare vector components.
const expectVector = (
    vector: Vector3d,
    x: number,
    y: number,
    z: number
): void => {
    expect(vector.GetX()).toBeCloseTo(x);
    expect(vector.GetY()).toBeCloseTo(y);
    expect(vector.GetZ()).toBeCloseTo(z);
};

// --------------------------------------------------
// Constructor and component accessors
// --------------------------------------------------

describe("Component accessors", () => {

    it("should initialize vector components correctly", () => {
        const vector = new Vector3d(1, 2, 3);

        expectVector(vector, 1, 2, 3);
    });

    it("should return the correct X component", () => {
        const vector = new Vector3d(10, 20, 30);

        expect(vector.GetX()).toBe(10);
    });

    it("should return the correct Y component", () => {
        const vector = new Vector3d(10, 20, 30);

        expect(vector.GetY()).toBe(20);
    });

    it("should return the correct Z component", () => {
        const vector = new Vector3d(10, 20, 30);

        expect(vector.GetZ()).toBe(30);
    });

    it("should update the X component", () => {
        const vector = new Vector3d(1, 2, 3);

        vector.SetX(10);

        expectVector(vector, 10, 2, 3);
    });

    it("should update the Y component", () => {
        const vector = new Vector3d(1, 2, 3);

        vector.SetY(20);

        expectVector(vector, 1, 20, 3);
    });

    it("should update the Z component", () => {
        const vector = new Vector3d(1, 2, 3);

        vector.SetZ(30);

        expectVector(vector, 1, 2, 30);
    });
});

// --------------------------------------------------
// Addition
// --------------------------------------------------

describe("Addition", () => {

    it("AddToCurrent should modify the current vector", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(4, 5, 6);

        vector.AddToCurrent(other);

        expectVector(vector, 5, 7, 9);
    });

    it("AddToNew should return a new vector", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(4, 5, 6);

        const result = vector.AddToNew(other);

        expectVector(result, 5, 7, 9);
        expectVector(vector, 1, 2, 3);

        expect(result).not.toBe(vector);
    });
});

// --------------------------------------------------
// Subtraction
// --------------------------------------------------

describe("Subtraction", () => {

    it("SubtractToCurrent should modify the current vector", () => {
        const vector = new Vector3d(10, 20, 30);
        const other = new Vector3d(1, 2, 3);

        vector.SubtractToCurrent(other);

        expectVector(vector, 9, 18, 27);
    });

    it("SubtractToNew should return a new vector", () => {
        const vector = new Vector3d(10, 20, 30);
        const other = new Vector3d(1, 2, 3);

        const result = vector.SubtractToNew(other);

        expectVector(result, 9, 18, 27);
        expectVector(vector, 10, 20, 30);

        expect(result).not.toBe(vector);
    });
});

// --------------------------------------------------
// Multiplication (component-wise)
// --------------------------------------------------

describe("Multiplication", () => {

    it("MultiplyToCurrent should multiply each component", () => {
        const vector = new Vector3d(2, 3, 4);
        const other = new Vector3d(4, 5, 6);

        vector.MultiplyToCurrent(other);

        expectVector(vector, 8, 15, 24);
    });

    it("MultiplyToNew should return a new multiplied vector", () => {
        const vector = new Vector3d(2, 3, 4);
        const other = new Vector3d(4, 5, 6);

        const result = vector.MultiplyToNew(other);

        expectVector(result, 8, 15, 24);
        expectVector(vector, 2, 3, 4);

        expect(result).not.toBe(vector);
    });
});

// --------------------------------------------------
// Division (component-wise)
// --------------------------------------------------

describe("Division", () => {

    it("DivideToCurrent should divide each component", () => {
        const vector = new Vector3d(8, 9, 12);
        const other = new Vector3d(2, 3, 4);

        vector.DivideToCurrent(other);

        expectVector(vector, 4, 3, 3);
    });

    it("DivideToNew should return a new divided vector", () => {
        const vector = new Vector3d(8, 9, 12);
        const other = new Vector3d(2, 3, 4);

        const result = vector.DivideToNew(other);

        expectVector(result, 4, 3, 3);
        expectVector(vector, 8, 9, 12);

        expect(result).not.toBe(vector);
    });
});

// --------------------------------------------------
// Inversion
// --------------------------------------------------

describe("invertVector", () => {

    it("should invert all vector components", () => {
        const vector = new Vector3d(1, -2, 3);

        vector.invertVector();

        expectVector(vector, -1, 2, -3);
    });

    it("should handle a zero vector", () => {
        const vector = new Vector3d(0, 0, 0);

        vector.invertVector();

        expectVector(vector, 0, 0, 0);
    });
});

// --------------------------------------------------
// Equality
// --------------------------------------------------

describe("Vector comparison", () => {

    it("isVectorEqual should return true for equal vectors", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(1, 2, 3);

        expect(vector.isVectorEqual(other)).toBe(true);
    });

    it("isVectorEqual should return false for different vectors", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(1, 2, 4);

        expect(vector.isVectorEqual(other)).toBe(false);
    });

    it("isVectorDifferent should return true for different vectors", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(4, 5, 6);

        expect(vector.isVectorDifferent(other)).toBe(true);
    });

    it("isVectorDifferent should return false for equal vectors", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(1, 2, 3);

        expect(vector.isVectorDifferent(other)).toBe(false);
    });
});

// --------------------------------------------------
// Vector length
// --------------------------------------------------

describe("GetVectorLength", () => {

    it("should calculate the vector length correctly", () => {
        const vector = new Vector3d(3, 4, 0);

        expect(vector.GetVectorLength()).toBeCloseTo(5);
    });

    it("should return zero for a zero vector", () => {
        const vector = new Vector3d(0, 0, 0);

        expect(vector.GetVectorLength()).toBe(0);
    });

    it("should calculate length with negative components", () => {
        const vector = new Vector3d(-3, -4, 0);

        expect(vector.GetVectorLength()).toBeCloseTo(5);
    });
});

// --------------------------------------------------
// Normalization
// --------------------------------------------------

describe("NormalizeVector", () => {

    it("should normalize a vector correctly", () => {
        const vector = new Vector3d(3, 0, 4);

        vector.NormalizeVector();

        expectVector(vector, 0.6, 0, 0.8);
    });

    it("should produce a vector with length equal to one", () => {
        const vector = new Vector3d(5, 7, 9);

        vector.NormalizeVector();

        expect(vector.GetVectorLength()).toBeCloseTo(1);
    });
});

// --------------------------------------------------
// Cross product
// --------------------------------------------------

describe("GetVectorCrossProduct", () => {

    it("should calculate the cross product correctly", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(4, 5, 6);

        const result = vector.GetVectorCrossProduct(other);

        expectVector(result, -3, 6, -3);
    });

    it("should return a new vector without modifying the original", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(4, 5, 6);

        const result = vector.GetVectorCrossProduct(other);

        expectVector(vector, 1, 2, 3);
        expectVector(other, 4, 5, 6);

        expect(result).not.toBe(vector);
        expect(result).not.toBe(other);
    });

    it("should return a zero vector for parallel vectors", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(2, 4, 6);

        const result = vector.GetVectorCrossProduct(other);

        expectVector(result, 0, 0, 0);
    });
});

// --------------------------------------------------
// Manhattan distance
// --------------------------------------------------

describe("GetMannhattanDistance", () => {

    it("should calculate the component-wise absolute differences", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(4, 6, 8);

        const result = vector.GetMannhattanDistance(other);

        expectVector(result, 3, 4, 5);
    });

    it("should handle negative component differences", () => {
        const vector = new Vector3d(10, 5, 2);
        const other = new Vector3d(3, 9, 7);

        const result = vector.GetMannhattanDistance(other);

        expectVector(result, 7, 4, 5);
    });

    it("should return a zero vector for identical vectors", () => {
        const vector = new Vector3d(1, 2, 3);
        const other = new Vector3d(1, 2, 3);

        const result = vector.GetMannhattanDistance(other);

        expectVector(result, 0, 0, 0);
    });
});