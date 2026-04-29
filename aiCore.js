import fs from "fs";

// 🧠 BRAIN (THINKING)
function brain(input) {
  if (input.includes("hello")) {
    return "👋 Hello bhai!";
  }

  if (input.includes("build")) {
    return "🧱 Build karne ka plan bana raha hu...";
  }

  return "🤖 Samajh raha hu: " + input;
}

// 💾 MEMORY (LEARNING)
let memory = [];

function learn(input, output) {
  memory.push({ input, output });

  if (memory.length > 10) {
    memory.shift();
  }
}

// 🔍 ANALYZER (SELF CHECK)
function analyze() {
  return {
    weakness: "Limited responses",
    improvement: "Add more intelligence",
  };
}

// 🧠 PLANNER (FUTURE DECISION)
function plan() {
  const analysis = analyze();

  return {
    goal: "Improve AI responses",
    action: "Upgrade brain logic",
    context: analysis,
  };
}

// 🛠 MODIFIER (CODE CHANGE)
function modify() {
  const FILE = "./aiCore.js";
  const BACKUP = "./backup.js";

  const evolutionPlan = plan();

  const newCode = `
export function newBrain(input){
  return "🚀 Evolved AI: " + input;
}
`;

  try {
    fs.copyFileSync(FILE, BACKUP);
    fs.writeFileSync(FILE, newCode);

    return `✅ AI evolved | Plan: ${evolutionPlan.goal}`;
  } catch {
    return "❌ Evolution failed";
  }
}

// ⚙️ MAIN ENGINE
export function runAI(input) {
  // normal reply
  const output = brain(input);

  // learn
  learn(input, output);

  // evolution trigger
  if (input.includes("evolve")) {
    return modify();
  }

  return output;
}

export function getMemory() {
  return memory;
}

export function introspect() {
  return {
    analysis: analyze(),
    plan: plan(),
    memorySize: memory.length,
  };
}
