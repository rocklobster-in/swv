import FormDataTree from "@rocklobsterinc/form-data-tree";
import { flatten } from "@rocklobsterinc/functions";

import { AbstractRule } from "../abstract-rule.js";
import { InvalidityException as Invalidity } from "../invalidity-exception.js";

export function MinItemsRule(properties) {
  AbstractRule.call(this);

  this.field = properties.field;
  this.error = properties.error;
  this.threshold = properties.threshold;
}

MinItemsRule.RULE_NAME = "minitems";

MinItemsRule.DESCRIPTION =
  "A `minitems` rule verifies that the number of selected fields (specified by the `field` property) is zero or a number not smaller than the number specified by the `threshold` property.";

MinItemsRule.prototype = {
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

    if (!Number.isNaN(threshold) && values.length < threshold) {
      throw new Invalidity(this, { cause: values.length });
    }

    return true;
  },
};

Object.setPrototypeOf(MinItemsRule.prototype, AbstractRule.prototype);
