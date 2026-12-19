import { rulesDictionary } from "./rules/index.js";

export const Vocabulary = {};

Vocabulary.VERSION = "2026-09-20";

Vocabulary.RULES = rulesDictionary;

export { InvalidityException } from "./invalidity-exception.js";
export { AbstractRule } from "./abstract-rule.js";
export { CompositeRule } from "./composite-rule.js";
