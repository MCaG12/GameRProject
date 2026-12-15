import type Pixel from "../../renderer/interface/Pixel";
import type GlobalStates from "../interface/GlobalStates";

export default function handleInput(p_GlobalStates : GlobalStates)
{
    const paint : Pixel
    =
    {
        Red :  255,
        Green :  255,
        Blue : 255
    }

    switch (p_GlobalStates.LastKeyPressed) {
    case "d": 
      if (p_GlobalStates.TESTx < p_GlobalStates.GridWidth - 1) 
      {
        p_GlobalStates.TESTx++; 
        console.log(p_GlobalStates.TESTx); 
      }
      break;

    case "a": 
      if (p_GlobalStates.TESTx > 0) 
        p_GlobalStates.TESTx--; console.log(p_GlobalStates.TESTx); 
        break;

    case "w": 
      if (p_GlobalStates.TESTy > 0) 
        p_GlobalStates.TESTy--; console.log(p_GlobalStates.TESTy); 
        break;

    case "s": 
      if (p_GlobalStates.TESTy < p_GlobalStates.GridHeight - 1) 
        p_GlobalStates.TESTy++; console.log(p_GlobalStates.TESTy); 
        break;

    case "enter": 
      p_GlobalStates
      .PixelBuffer
      .PaintPixelBufferPoint(p_GlobalStates.TESTx, p_GlobalStates.TESTy, paint); 
      break;
  }
}