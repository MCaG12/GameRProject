import type Translation from "../../renderer/Transform";
import type CarState from "../../Networking/interface/CarState";

export default interface CarInformation
{
    ModelFilePath : string,
    ModelTransform : Translation,
    ModelState : CarState
}