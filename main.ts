import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input").find((f) => f.endsWith(".in")) as string;
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) data[i] = b ^ 32;
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
