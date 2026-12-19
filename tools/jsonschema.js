import { Vocabulary } from "../index.js";

const schema = {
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
      type: "array",
      items: {
        type: "object",
        properties: {
          rule: {
            type: "string",
            enum: Array.from(Vocabulary.RULES.keys()),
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
              type: "string",
            },
          },
          base: {
            type: "string",
          },
          interval: {
            type: "number",
            minimum: 0,
          },
          threshold: {
            type: "string",
          },
        },
        required: ["rule"],
      },
    },
  },
};

console.log(JSON.stringify(schema, null, "  "));
