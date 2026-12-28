import type Translation from "../../renderer/Transform";
import type CarState from "./CarState";

export default interface CarInformation
{
    ModelFilePath : string,
    ModelTransform : Translation,
    ModelState : CarState
}