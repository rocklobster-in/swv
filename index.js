export { InvalidityException } from "./invalidity-exception.js";
export { AbstractRule } from "./abstract-rule.js";
export { CompositeRule } from "./composite-rule.js";

import { rulesDictionary } from "./rules/index.js";

const Vocabulary = {
  VERSION: "2026-09-20",
  RULES: rulesDictionary,
};

export { rulesDictionary };
export { Vocabulary };
