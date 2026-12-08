export function validate(schema, data) {
  const { error } = schema.validate(data, {
    abortEarly: false
  });

  // if no error return as empty object, when data processes
  if (!error) return {};

  const errors = {};

  error.details.forEach((detail) => {
    const field = detail.path[0];

    errors[field] = detail.message;
  });

  return errors;
}
