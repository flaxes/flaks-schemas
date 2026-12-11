const Joi = require("joi");

// Create a custom Joi extension
/** @type {Joi.Root} */
const joi = Joi.extend((joi) => ({
    type: "array",
    base: joi.array(),
    messages: {
        "array.maxSerializedLength": "Combined string length exceeds {{#limit}} characters",
    },
    rules: {
        maxSerializedLength: {
            method(limit) {
                return this.$_addRule({ name: "maxSerializedLength", args: { limit } });
            },
            args: [
                {
                    name: "limit",
                    assert: (value) => typeof value === "number" && value > 0,
                    message: "must be a positive number",
                },
            ],
            validate(value, helpers, args) {
                const combinedLength = JSON.stringify(value).length;
                if (combinedLength > args.limit) {
                    return helpers.error("array.maxSerializedLength", { limit: args.limit });
                }
                return value; // valid
            },
        },
    },
}));

module.exports = joi;
