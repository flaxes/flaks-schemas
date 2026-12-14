const joi = require("./custom-joi");

const STRING = joi.string();
const ARRAY = joi.array();

const NUMBER = joi.number();
const NUMBER_INT = NUMBER.integer();
const NUMBER_POSITIVE_ARRAY = ARRAY.items(NUMBER.positive());

/** @param {any[]} possibles */
const ENUM = (possibles) => joi.valid(...possibles);

const boolSchema = joi.bool().allow(0, 1, null);
const boolSchemaRequired = boolSchema.required();
const numberSchema = NUMBER;
const numberPositiveSchema = NUMBER.positive();
const numberPositiveSchemaRequired = numberPositiveSchema.required();
const numberPositiveMax1kSchema = NUMBER.positive().max(1000);
const numberPositiveMax100Schema = NUMBER.positive().max(100);
const string100Schema = STRING.max(100);
const string50Schema = STRING.max(50);
const stringSchema = STRING;
const stringTinyTextSchema = STRING.max(255);
const string100SchemaRequired = string100Schema.required();
const string50SchemaRequired = string50Schema.required();
const string50SchemaEmpty = string50Schema.allow("");
const stringTextSchema = STRING.max(65e3);
const stringAlphanum = STRING.alphanum();
const orderDirSchema = ENUM(["ASC", "DESC"]);

const arraySchema = ARRAY;
const dateSchema = joi.date();
const enumSchema = ENUM;
/** @param {any[]} possibles */
const enumArraySchema = (possibles) => ARRAY.items(ENUM(possibles)).unique().max(100);
const createArraySchema = (itemSchema = string50Schema, maxItems = 10, minItems = 0) => {
    return ARRAY.items(itemSchema).min(minItems).max(maxItems);
};

const int = {
    tinyint: NUMBER_INT.min(-128).max(128),
    tinyintU: NUMBER_INT.min(0).max(255),
    smallint: NUMBER_INT.min(-32768).max(32767),
    smallintU: NUMBER_INT.min(0).max(65535),
    mediumint: NUMBER_INT.min(-8388608).max(8388607),
    mediumintU: NUMBER_INT.min(0).max(16777215),
    int: NUMBER_INT.min(-2147483648).max(2147483647),
    intU: NUMBER_INT.min(0).max(4294967295),
    decimal: NUMBER.min(-1e6).max(1e6),
    decimalU: NUMBER.positive().max(1e6),
    float: NUMBER,
    floatU: NUMBER.positive(),
    double: NUMBER,
    doubleU: NUMBER.positive(),
};

const numberPositiveArraySchema = NUMBER_POSITIVE_ARRAY;
const numberPositiveArrayMin1Max200Schema = NUMBER_POSITIVE_ARRAY.min(1).max(200);
/** @param {joi.PartialSchemaMap<any>} dto */
const dataManySchema = (dto) => joi.object({ data: ARRAY.items(dto) });

/** @param {joi.PartialSchemaMap<any>} dto */
const objectSchema = (dto) => joi.object(dto);

/** @param {joi.ObjectSchema} schema @param {string[]} keys */
const objectForkOptional = (schema, keys) => schema.fork(keys, (prop) => prop.optional());

const h = {
    int,
    boolSchema,
    boolSchemaRequired,
    numberSchema,
    numberPositiveSchema,
    numberPositiveSchemaRequired,
    numberPositiveMax1kSchema,
    numberPositiveMax100Schema,
    string100Schema,
    string50Schema,
    stringSchema,
    stringTinyTextSchema,
    string100SchemaRequired,
    string50SchemaRequired,
    string50SchemaEmpty,
    stringTextSchema,
    stringAlphanum,
    orderDirSchema,
    arraySchema,
    dateSchema,
    enumSchema,
    enumArraySchema,
    createArraySchema,
    numberPositiveArraySchema,
    numberPositiveArrayMin1Max200Schema,
    dataManySchema,
    objectSchema,
    objectForkOptional,
};

module.exports = h;
