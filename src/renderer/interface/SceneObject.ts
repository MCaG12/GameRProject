import type Mesh from "../Mesh";
import type Translation from "../Transform";

export default interface SceneObject
{
    ObjectTransform : Translation;
    ObjectMesh : Mesh;
}