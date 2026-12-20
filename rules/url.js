import FormDataTree from "@rocklobsterinc/form-data-tree";
import { flatten } from "@rocklobsterinc/functions";

import { AbstractRule } from "../abstract-rule.js";
import { InvalidityException as Invalidity } from "../invalidity-exception.js";

export function UrlRule(properties) {
  AbstractRule.call(this);

  this.field = properties.field;
  this.error = properties.error;
}

UrlRule.RULE_NAME = "url";

UrlRule.DESCRIPTION =
  "A `url` rule verifies that the field specified by the `field` property is empty or contains a valid URL (only 'http' and 'https' protocols are acceptable).";

UrlRule.prototype = {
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

    for (const value of values) {
      if (!UrlRule.isUrl(value)) {
        throw new Invalidity(this, { cause: value });
      }
    }

    return true;
  },
};

Object.setPrototypeOf(UrlRule.prototype, AbstractRule.prototype);

/**
 * Returns true if the given string is a well-formed URL.
 *
 * @param {string} text - String to check.
 */
UrlRule.isUrl = (text) => {
  const allowedProtocols = ["http", "https"];

  try {
    const urlObj = new URL(text);
    const protocol = urlObj.protocol.replace(/:$/, "");
    return allowedProtocols.includes(protocol);
  } catch {
    return false;
  }
};
