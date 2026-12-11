const joi = require("./custom-joi");
const timeSchema = require('./time.schema');

const dateFilterSchema = joi.alternatives(
    joi.object({ time: timeSchema }),
    joi.object({ from: timeSchema, to: timeSchema }),
);

module.exports = dateFilterSchema;
