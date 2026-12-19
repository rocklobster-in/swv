import FormDataTree from "@rocklobsterinc/form-data-tree";
import { flatten } from "@rocklobsterinc/functions";

import { DateRule } from "./date.js";
import { AbstractRule } from "../abstract-rule.js";
import { InvalidityException as Invalidity } from "../invalidity-exception.js";

export function DayofweekRule(properties) {
  AbstractRule.call(this);

  this.field = properties.field;
  this.error = properties.error;
  this.accept = properties.accept;
}

DayofweekRule.RULE_NAME = "dayofweek";

DayofweekRule.DESCRIPTION =
  "A `dayofweek` rule verifies that the field specified by the `field` property is empty or contains a date value that is on the day of the week specified by the `accept` property. The `accept` property accepts an array of ISO 8601 integer values representing the days of the week (1 through 7, with 1 being Monday and 7 being Sunday).";

DayofweekRule.prototype = {
  /**
   * Validates the form data according to the logic defined by the rule.
   *
   * @param {Object} formDataTree - FormDataTree object to validate.
   * @param {Object} context - Optional context.
   */
  validate(formDataTree, context) {
    const values = flatten(formDataTree.getAll(this.field));

    if (!values.length) {
      return true;
    }

    const convertToIso8601 = (jsDow) => (0 === jsDow ? 7 : jsDow);

    for (const value of values) {
      if (DateRule.isDate(value)) {
        const date = new Date(value);
        const day = convertToIso8601(date.getUTCDay());

        if (!this.accept?.map(String).includes(String(day))) {
          throw new Invalidity(this, { cause: value });
        }
      }
    }

    return true;
  },
};

Object.setPrototypeOf(DayofweekRule.prototype, AbstractRule.prototype);
