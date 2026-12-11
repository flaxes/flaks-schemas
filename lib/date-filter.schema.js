const joi = require("./custom-joi");

const date = joi.date().optional();

const dateFilterSchema = joi.alternatives(joi.object({ date }), joi.object({ from: date, to: date }));

module.exports = dateFilterSchema;
