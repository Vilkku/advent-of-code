import { getInput } from "../util/input";
import { printAnswer } from "../util/benchmark";

const input = await getInput(import.meta.dir, "input.txt");
const _exampleInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

function parseInventory(input: string): number[] {
  return input
    .trim()
    .split("\n")
    .map((row) => parseInt(row, 10));
}

function getCounts(inventory: number[]): Map<number, number> {
  const counts = new Map<number, number>();

  inventory.forEach((id) => {
    const val = counts.getOrInsert(id, 0);
    counts.set(id, val + 1);
  });

  return counts;
}

printAnswer(
  "Part 1",
  () => {
    const counts = getCounts(parseInventory(input));
    const sortedIds = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([id, _value]) => id);
    return sortedIds.slice(0, 3).reduce((prev, curr) => prev * curr, 1);
  },
  39288496,
);

printAnswer(
  "Part 2",
  () => {
    const counts = getCounts(parseInventory(input));
    const sortedIds = [...counts.entries()].sort((a, b) => a[1] - b[1]).map(([id, _value]) => id);
    return sortedIds.slice(0, 3).reduce((prev, curr) => prev * curr, 1);
  },
  102181716,
);
