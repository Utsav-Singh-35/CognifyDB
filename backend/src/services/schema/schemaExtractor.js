const { getDB } = require('../../config/database');

const extractSchema = async (collectionName) => {
  try {
    const db = getDB();
    const collection = db.collection(collectionName);

    // Sample documents to infer schema
    const samples = await collection.find().limit(100).toArray();

    if (samples.length === 0) {
      return { fields: {}, sampleCount: 0 };
    }

    const schema = { fields: {}, sampleCount: samples.length };

    // Analyze field types
    for (const doc of samples) {
      analyzeDocument(doc, schema.fields);
    }

    return schema;

  } catch (error) {
    console.error('Schema extraction error:', error);
    throw error;
  }
};

const analyzeDocument = (doc, fields, prefix = '') => {
  for (const [key, value] of Object.entries(doc)) {
    const fieldPath = prefix ? `${prefix}.${key}` : key;
    
    if (!fields[fieldPath]) {
      fields[fieldPath] = {
        type: getType(value),
        examples: []
      };
    }

    // Store example values
    if (fields[fieldPath].examples.length < 3) {
      fields[fieldPath].examples.push(value);
    }

    // Recursively analyze nested objects
    if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
      analyzeDocument(value, fields, fieldPath);
    }
  }
};

const getType = (value) => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (value instanceof Date) return 'date';
  return typeof value;
};

module.exports = { extractSchema };
