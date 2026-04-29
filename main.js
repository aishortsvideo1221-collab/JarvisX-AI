import { runAI } from "./aiCore.js";

const input = process.argv.slice(2).join(" ");

const output = runAI(input);

console.log("🤖", output);
