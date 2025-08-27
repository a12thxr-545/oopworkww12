// input.ts
import * as readline from "readline";
import { OOPCourseMenu } from "./calculate";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function ask(question: string): Promise<string> {
  return new Promise((resolve) => rl.question(question, resolve));
}

function safeNumber(input: string): number {
  const num = parseFloat(input);
  return isNaN(num) ? 0 : num;
}

async function main() {
  const oopMenuCourse = new OOPCourseMenu("Programming Paradigms");

    oopMenuCourse.attentions.push({ name: `w${1}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${2}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${3}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${4}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${5}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${6}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${7}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${8}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${9}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${10}`, value: 1 });
    oopMenuCourse.attentions.push({ name: `w${11}`, value: 0 });
    oopMenuCourse.attentions.push({ name: `w${12}`, value: 0 });
    oopMenuCourse.attentions.push({ name: `w${13}`, value: 0 });
    oopMenuCourse.attentions.push({ name: `w${14}`, value: 0 });
    oopMenuCourse.attentions.push({ name: `w${15}`, value: 0 });

  oopMenuCourse.actions.push({ name: `w${1}`, value: 0.75 });
    oopMenuCourse.actions.push({ name: `w${2}`, value: 0.75 });
    oopMenuCourse.actions.push({ name: `w${3}`, value: 1 });
    oopMenuCourse.actions.push({ name: `w${4}`, value: 0.8 });
    oopMenuCourse.actions.push({ name: `w${5}`, value: 0 });
    oopMenuCourse.actions.push({ name: `w${6}`, value: 1 });
    oopMenuCourse.actions.push({ name: `w${7}`, value: 0.75 });
    oopMenuCourse.actions.push({ name: `w${8}`, value: 0.5 });
    oopMenuCourse.actions.push({ name: `w${9}`, value: 0.5 });
    oopMenuCourse.actions.push({ name: `w${10}`, value: 0.333 });
    oopMenuCourse.actions.push({ name: `w${11}`, value: 0 });
    oopMenuCourse.actions.push({ name: `w${12}`, value: 0 });
    oopMenuCourse.actions.push({ name: `w${13}`, value: 0 });
    oopMenuCourse.actions.push({ name: `w${14}`, value: 0 });

    oopMenuCourse.tests.push({ name: `w${1}`, value: 0.434 });
    oopMenuCourse.tests.push({ name: `w${2}`, value: 0 });
    oopMenuCourse.tests.push({ name: `w${3}`, value: 0 });

    oopMenuCourse.bonuses.push({ name: `bonus${1}`, value: 1 });
    oopMenuCourse.bonuses.push({ name: `bonus${2}`, value: 1 });
    oopMenuCourse.bonuses.push({ name: `bonus${3}`, value: 0.75 });


  rl.close();

  // คำนวณและแสดงผล
  oopMenuCourse.calculateSummary();
  oopMenuCourse.showSummary();
  oopMenuCourse.showDetails();

  console.log("\n>>> Final Results <<<");
  oopMenuCourse.summaries.forEach((s) => {
    console.log(`${s.type}: Total = ${s.total.toFixed(2)}, Grade = ${s.grade}`);
  });
}

main();
