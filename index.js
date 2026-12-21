import { rulesDictionary } from "./rules/index.js";

const VERSION = "2026-09-20";

const IDENTIFIER = `https://raw.githubusercontent.com/rocklobster-in/swv/refs/tags/${VERSION}/schema.json`;

const RULES = rulesDictionary;

export const Vocabulary = {
  VERSION,
  IDENTIFIER,
  RULES,
};

export { InvalidityException } from "./invalidity-exception.js";
export { AbstractRule } from "./abstract-rule.js";
export { CompositeRule } from "./composite-rule.js";
