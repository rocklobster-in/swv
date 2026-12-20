import FormDataTree from "@rocklobsterinc/form-data-tree";
import { flatten } from "@rocklobsterinc/functions";

import { AbstractRule } from "../abstract-rule.js";
import { InvalidityException as Invalidity } from "../invalidity-exception.js";

export function MaxLengthRule(properties) {
  AbstractRule.call(this);

  this.field = properties.field;
  this.error = properties.error;
  this.threshold = properties.threshold;
}

MaxLengthRule.RULE_NAME = "maxlength";

MaxLengthRule.DESCRIPTION =
  "A `maxlength` rule counts the characters (as UTF-16 code units) in the fields specified by the `field` property. It verifies that the total number of characters is zero or a number not larger than the number specified by the `threshold` property.";

MaxLengthRule.prototype = {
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

    const threshold = parseInt(this.threshold);

    const totalLength = values.reduce((accumulator, current) => {
      return accumulator + current.length;
    }, 0);

    if (!Number.isNaN(threshold) && threshold < totalLength) {
      throw new Invalidity(this, { cause: totalLength });
    }

    return true;
  },
};

Object.setPrototypeOf(MaxLengthRule.prototype, AbstractRule.prototype);
