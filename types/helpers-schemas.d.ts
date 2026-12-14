export = h;
import joi = require("./custom-joi");
/** @param {any[]} possibles */
declare const ENUM: (possibles: any[]) => joi.Schema<any>;
/** @param {any[]} possibles */
declare const enumArraySchema: (possibles: any[]) => joi.ArraySchema<any[]>;
declare const createArraySchema: (itemSchema?: joi.StringSchema<string>, maxItems?: number, minItems?: number) => joi.ArraySchema<string[]>;
/** @param {joi.PartialSchemaMap<any>} dto */
declare const dataManySchema: (dto: joi.PartialSchemaMap<any>) => joi.ObjectSchema<any>;
/** @param {joi.PartialSchemaMap<any>} dto */
declare const objectSchema: (dto: joi.PartialSchemaMap<any>) => joi.ObjectSchema<any>;
/** @param {joi.ObjectSchema} schema @param {string[]} keys */
declare const objectForkOptional: (schema: joi.ObjectSchema, keys: string[]) => joi.ObjectSchema<any>;
declare const h: {
    int: {
        tinyint: joi.NumberSchema<number>;
        tinyintU: joi.NumberSchema<number>;
        smallint: joi.NumberSchema<number>;
        smallintU: joi.NumberSchema<number>;
        mediumint: joi.NumberSchema<number>;
        mediumintU: joi.NumberSchema<number>;
        int: joi.NumberSchema<number>;
        intU: joi.NumberSchema<number>;
        decimal: joi.NumberSchema<number>;
        decimalU: joi.NumberSchema<number>;
        float: joi.NumberSchema<number>;
        floatU: joi.NumberSchema<number>;
        double: joi.NumberSchema<number>;
        doubleU: joi.NumberSchema<number>;
    };
    boolSchema: joi.BooleanSchema<boolean>;
    boolSchemaRequired: joi.BooleanSchema<boolean>;
    numberSchema: joi.NumberSchema<number>;
    numberPositiveSchema: joi.NumberSchema<number>;
    numberPositiveSchemaRequired: joi.NumberSchema<number>;
    numberPositiveMax1kSchema: joi.NumberSchema<number>;
    numberPositiveMax100Schema: joi.NumberSchema<number>;
    string100Schema: joi.StringSchema<string>;
    string50Schema: joi.StringSchema<string>;
    stringSchema: joi.StringSchema<string>;
    stringTinyTextSchema: joi.StringSchema<string>;
    string100SchemaRequired: joi.StringSchema<string>;
    string50SchemaRequired: joi.StringSchema<string>;
    string50SchemaEmpty: joi.StringSchema<string>;
    stringTextSchema: joi.StringSchema<string>;
    stringAlphanum: joi.StringSchema<string>;
    orderDirSchema: joi.Schema<any>;
    arraySchema: joi.ArraySchema<any[]>;
    dateSchema: joi.DateSchema<Date>;
    enumSchema: typeof ENUM;
    enumArraySchema: typeof enumArraySchema;
    createArraySchema: typeof createArraySchema;
    numberPositiveArraySchema: joi.ArraySchema<number[]>;
    numberPositiveArrayMin1Max200Schema: joi.ArraySchema<number[]>;
    dataManySchema: typeof dataManySchema;
    objectSchema: typeof objectSchema;
    objectForkOptional: typeof objectForkOptional;
};
