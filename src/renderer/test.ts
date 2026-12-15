import path from "path";
import Mesh from "./Mesh";

const cubePath = path.resolve(__dirname, "./models/cube.obj");
const test: Mesh = new Mesh();

async function test1()
{
    await test.LoadModel(cubePath);
}

test1();
console.log("bear")