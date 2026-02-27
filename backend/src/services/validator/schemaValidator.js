const schemaService = require('../schema/schemaExtractor');

const validate = async (intent, collection) => {
  try {
    const schema = await schemaService.extractSchema(collection);
    const errors = [];

    // Validate filters
    if (intent.filters) {
      for (const filter of intent.filters) {
        if (!schema.fields[filter.field]) {
          errors.push(`Field '${filter.field}' does not exist in collection schema`);
        }
      }
    }

    // Validate groupBy fields
    if (intent.groupBy) {
      for (const field of intent.groupBy) {
        if (!schema.fields[field]) {
          errors.push(`GroupBy field '${field}' does not exist in collection schema`);
        }
      }
    }

    // Validate aggregation fields
    if (intent.aggregations) {
      for (const agg of intent.aggregations) {
        if (agg.field && !schema.fields[agg.field]) {
          errors.push(`Aggregation field '${agg.field}' does not exist in collection schema`);
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };

  } catch (error) {
    console.error('Validation error:', error);
    return {
      isValid: false,
      errors: ['Schema validation failed: ' + error.message]
    };
  }
};

module.exports = { validate };
