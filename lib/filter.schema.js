const joi = require("./custom-joi");
const { arraySchema, string50Schema, numberSchema, objectSchema, boolSchema } = require("./helpers-schemas");

const STRING = string50Schema.min(1);
const NUMBER = numberSchema.min(0).max(1e15);

const complicatedFilter = {
    CONTAINS: STRING,
    ENDWITH: STRING,
    STARTWITH: STRING,
    IN: arraySchema.items(STRING, NUMBER).min(1),
    EMPTY: boolSchema,
};

const KEYS = Object.keys(complicatedFilter);

const filterSchema = joi.alternatives(objectSchema(complicatedFilter).xor(...KEYS), STRING, NUMBER, boolSchema);

module.exports = filterSchema;
