import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const text = fs.readFileSync(input + "/" + name, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) {
  lines.pop();
}
const result = lines
  .map((line) => [...line].reverse().join("") + "\n")
  .join("");
fs.writeFileSync(output + "/" + name.replace(/in$/, "out"), result);
