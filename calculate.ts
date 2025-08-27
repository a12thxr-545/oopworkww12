// calculate.ts
export interface IScoreItem {
  name: string;
  value: number;
}

export interface ITest extends IScoreItem {}
export interface IAttention extends IScoreItem {}
export interface IAction extends IScoreItem {}
export interface IBonus extends IScoreItem {}

export interface ISummary {
  type: "Actual" | "Sandbox" | "Best";
  attentions: number;
  actions: number;
  tests: number;
  bonus: number;
  total: number;
  grade: string;
}

export interface ICourse {
  courseName: string;
  attentions: IAttention[];
  actions: IAction[];
  tests: ITest[];
  bonuses: IBonus[];
  summaries: ISummary[];

  calculateSummary(): void;
  showSummary(): void;
  showDetails(): void;
}

export function calculateGrade(total: number): string {
  if (total >= 80) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  return "F";
}

export class OOPCourseMenu implements ICourse {
  public attentions: IAttention[] = [];
  public actions: IAction[] = [];
  public tests: ITest[] = [];
  public bonuses: IBonus[] = [];
  public summaries: ISummary[] = [];

  constructor(public courseName: string) {}

  private calc(att: number, act: number, tst: number, bon: number, type: ISummary["type"]): ISummary {
    const total = att + act + tst + bon;
    const grade = calculateGrade(total);
    return { type, attentions: att, actions: act, tests: tst, bonus: bon, total, grade };
  }

calculateSummary(): void {
  const MAX_ATT = 20;
  const MAX_ACT = 40;
  const MAX_TEST = 40;
  const MAX_BONUS = 5;

  // รวมคะแนน Actual
  const attTotalValue = this.attentions.reduce((s, a) => s + a.value, 0);
  const actTotalValue = this.actions.reduce((s, a) => s + a.value, 0);
  const tstTotalValue = this.tests.reduce((s, a) => s + a.value, 0);
  const bonTotalValue = this.bonuses.reduce((s, a) => s + a.value, 0);

  // จำนวน item
  const attCount = this.attentions.length || 1;
  const actCount = this.actions.length || 1;
  const tstCount = this.tests.length || 1;
  const bonCount = this.bonuses.length || 1;

  // Actual (ไม่รวมโบนัส)
  const attActual = (attTotalValue / attCount) * MAX_ATT;
  const actActual = (actTotalValue / actCount) * MAX_ACT;
  const tstActual = (tstTotalValue / tstCount) * MAX_TEST;
  const bonActual = 0;

  // Sandbox = Actual + โบนัสพิเศษ
  const attSandbox = attActual;
  const actSandbox = actActual;
  const tstSandbox = tstActual;
  const bonSandbox = Math.min((bonTotalValue / bonCount) * MAX_BONUS + 1, MAX_BONUS);


  this.summaries = [
    this.calc(attActual, actActual, tstActual, bonActual, "Actual"),
    this.calc(attSandbox, actSandbox, tstSandbox, bonSandbox, "Sandbox"),
  ];
}

  showSummary(): void {
    console.log(`\n=== Summary of ${this.courseName} ===`);
    console.table(
      this.summaries.map((s) => ({
        Type: s.type,
        "Attentions(20)": s.attentions.toFixed(2),
        "Actions(40)": s.actions.toFixed(2),
        "Tests(40)": s.tests.toFixed(2),
        "Bonus(5)": s.bonus.toFixed(2),
        "Total(100)": s.total.toFixed(2),
        Grade: s.grade,
      }))
    );
  }

  showDetails(): void {
    console.log("\n--- Attentions ---");
    console.table(this.attentions);
    console.log("\n--- Actions ---");
    console.table(this.actions);
    console.log("\n--- Tests ---");
    console.table(this.tests);
    console.log("\n--- Bonus ---");
    console.table(this.bonuses);
  }
}
