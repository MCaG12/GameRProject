import type CarState from "./CarState";
import type PlayerAction from "./PlayerAction";

export default interface Player
{
    PlayerId : number;
    PlayerCarState : CarState;
    PlayerAction : PlayerAction;
}