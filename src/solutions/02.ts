const WAYPOINTS = ["r", "o", "y", "g", "b", "v"];

const calculateDistance = (input: string) => {
  let pos = 0;
  let dist = 0;
  for (const instruction of input.trim().split("")) {
    const nextPos = WAYPOINTS.indexOf(instruction);
    const newDist = nextPos > pos ? nextPos - pos : nextPos + WAYPOINTS.length - pos;
    pos = nextPos;
    dist += newDist;
  }
  return dist;
};

const instructionOrder = (instruction: string) => {
  const index = WAYPOINTS.indexOf(instruction);
  return index === 0 ? WAYPOINTS.length : index;
};

const rearrangeToMaximizeDistance = (input: string) => {
  const instructionCounts = input
    .trim()
    .split("")
    .reduce(
      (acc, i) => {
        return {
          ...acc,
          [i]: (acc[i] ?? 0) + 1,
        };
      },
      {} as Record<string, number>,
    );
  const sorted = Object.entries(instructionCounts).sort(
    ([i1], [i2]) => instructionOrder(i2) - instructionOrder(i1),
  );
  return sorted.reduce((acc, [i, n]) => acc + i.repeat(n), "");
};

export function part1(input: string) {
  return calculateDistance(input);
}

export function part2(input: string) {
  return calculateDistance(rearrangeToMaximizeDistance(input));
}
