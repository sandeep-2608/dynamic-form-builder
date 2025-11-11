import Joi from "joi";

export const buildJoiSchema = (fields) => {
  const shape = {};

  fields.forEach((field) => {
    let fieldSchema = Joi.any();

    switch (field.type) {
      case "text":
        fieldSchema = Joi.string();
        if (field.validation?.min)
          fieldSchema = fieldSchema.min(field.validation.min);
        if (field.validation?.max)
          fieldSchema = fieldSchema.max(field.validation.max);
        if (field.validation?.regex)
          fieldSchema = fieldSchema.pattern(new RegExp(field.validation.regex));
        break;

      case "textarea":
        fieldSchema = Joi.string();
        if (field.validation?.min)
          fieldSchema = fieldSchema.min(field.validation.min);
        if (field.validation?.max)
          fieldSchema = fieldSchema.max(field.validation.max);
        break;

      case "number":
        fieldSchema = Joi.number();
        if (field.validation?.min)
          fieldSchema = fieldSchema.min(field.validation.min);
        if (field.validation?.max)
          fieldSchema = fieldSchema.max(field.validation.max);
        break;

      case "email":
        fieldSchema = Joi.string().email();
        break;

      case "date":
        fieldSchema = Joi.date().iso();
        break;

      case "checkbox":
        fieldSchema = Joi.boolean();
        break;
      case "radio":
      case "select":
        fieldSchema = Joi.string().valid(...field.options.map((o) => o.value));
        break;

      default:
        fieldSchema = Joi.string();
    }

    if (field.required) {
      fieldSchema = fieldSchema.required();
    } else {
      fieldSchema = fieldSchema.allow(null, "");
    }

    shape[field.name] = fieldSchema;
  });

  return Joi.object(shape);
};

export const validateFormSubmission = (answers, fields) => {
  const schema = buildJoiSchema(fields);
  return schema.validate(answers, { abortEarly: false });
};
