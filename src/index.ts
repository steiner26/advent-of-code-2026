import { readdir, readFile } from "node:fs/promises";

const SOLUTIONS_DIR = `${import.meta.dirname}/solutions`;
const DATA_DIR = `${import.meta.dirname}/data`;

const getLatestSolution = async () => {
  const puzzleSolutions = await readdir(SOLUTIONS_DIR);
  const puzzleNums = puzzleSolutions.map((file) => file.slice(0, 2));
  puzzleNums.sort();
  return puzzleNums.at(-1);
};

const getPuzzleNumber = async () => {
  const puzzleNumber = process.argv[2];
  if (!puzzleNumber) {
    return await getLatestSolution();
  }
  return puzzleNumber.length === 1 ? `0${puzzleNumber}` : puzzleNumber;
};

const puzzleNumber = await getPuzzleNumber();
const { part1, part2 } = await import(`./solutions/${puzzleNumber}.ts`);
const input = await readFile(`${DATA_DIR}/${puzzleNumber}.txt`, { encoding: "utf8" });
console.log(`running question ${puzzleNumber}`);
console.log(part1(input));
console.log(part2(input));
