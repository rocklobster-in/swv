import { Vocabulary } from "../index.js";

console.log("# Vocabulary");

console.log();
console.log("## Version");

console.log();
console.log(Vocabulary.VERSION);

console.log();
console.log("## Rules");

for (const [name, constructor] of Vocabulary.RULES) {
  console.log();
  console.log(`### ${name}`);

  console.log();
  console.log(constructor.DESCRIPTION);
}
