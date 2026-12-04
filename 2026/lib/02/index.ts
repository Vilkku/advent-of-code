import { getInput } from "../util/input";
import { printAnswer } from "../util/benchmark";

const input = await getInput(import.meta.dir, "input.txt");
const _example1Input = `obbvb`;
const _example2Input = `roygbvroygbvroygbv`;

const PATTERN = ["r", "o", "y", "g", "b", "v"];

function parseProgram(input: string): string[] {
  return input.trim().split("");
}

function getDistanceTravelled(program: string[]): number {
  let distanceTravelled = 0;
  let pos = 0;

  for (let i = 0; i < program.length; i++) {
    const nextPos = PATTERN.indexOf(program[i]!);
    let effectiveNextPos = nextPos;

    if (nextPos <= pos) {
      effectiveNextPos += PATTERN.length;
    }

    distanceTravelled += effectiveNextPos - pos;
    pos = nextPos;
  }

  return distanceTravelled;
}

printAnswer("Part 1", () => getDistanceTravelled(parseProgram(input)), 3544);

printAnswer(
  "Part 2",
  () => {
    const instructionWeights = new Map<string, number>([
      ["r", 6],
      ["o", 1],
      ["y", 2],
      ["g", 3],
      ["b", 4],
      ["v", 5],
    ]);

    const instructionToComparator = (instruction: string): number => {
      const weight = instructionWeights.get(instruction);

      if (weight === undefined) {
        throw new Error(`Invalid instruction ${instruction}`);
      }

      return weight;
    };

    const program = parseProgram(input).sort(
      (a, b) => instructionToComparator(b) - instructionToComparator(a),
    );

    return getDistanceTravelled(program);
  },
  5683,
);
