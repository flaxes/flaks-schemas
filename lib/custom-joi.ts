import Joi = require("joi");

declare module "joi" {
    interface ArraySchema<TSchema = any[]> {
        maxSerializedLength(max: number): this;
    }
}

export = Joi;
