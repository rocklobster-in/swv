import { Vocabulary } from "../index.js";

const schema = {
  $id: `https://raw.githubusercontent.com/rocklobster-in/swv/refs/tags/${Vocabulary.VERSION}/schema.json`,
  $schema: "https://json-schema.org/draft/2020-12/schema",
  title: `SWV Core ${Vocabulary.VERSION}`,
  type: "object",
  properties: {
    version: {
      type: "string",
    },
    locale: {
      type: "string",
    },
    rules: {
      $dynamicRef: "#rules",
    },
  },
  $defs: {
    rules: {
      $dynamicAnchor: "rules",
      type: "array",
      items: {
        type: "object",
        required: ["rule"],
        properties: {
          rule: {
            type: "string",
            enum: Array.from(Vocabulary.RULES.keys()),
          },
          rules: {
            $dynamicRef: "#rules",
          },
          field: {
            type: "string",
            pattern: "^[A-Za-z][-A-Za-z0-9_:]*$",
          },
          error: {
            type: "string",
          },
          accept: {
            type: "array",
            items: {
              type: ["number", "string"],
            },
          },
          base: {
            type: ["number", "string"],
          },
          interval: {
            type: "number",
            minimum: 0,
          },
          threshold: {
            type: ["number", "string"],
          },
        },
      },
    },
  },
};

console.log(JSON.stringify(schema, null, "  "));
