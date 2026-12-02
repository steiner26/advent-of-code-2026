import { splitRows } from "../utils/io.ts";

const getCounts = (nums: number[]) => {
  return nums.reduce(
    (acc, n) => {
      return { ...acc, [n]: (acc[n] ?? 0) + 1 };
    },
    {} as Record<number, number>,
  );
};

export function part1(input: string) {
  const nums = splitRows(input).map((n) => Number(n));
  const counts = getCounts(nums);

  const sortedCounts = Object.entries(counts).sort(([_1, count1], [_2, count2]) => count2 - count1);
  const topThree = sortedCounts.slice(0, 3).map(([num]) => Number(num));
  return topThree.reduce((acc, n) => acc * n);
}

export function part2(input: string) {
  const nums = splitRows(input).map((n) => Number(n));
  const counts = getCounts(nums);

  const sortedCounts = Object.entries(counts).sort(([_1, count1], [_2, count2]) => count1 - count2);
  const bottomThree = sortedCounts.slice(0, 3).map(([num]) => Number(num));
  return bottomThree.reduce((acc, n) => acc * n);
}
