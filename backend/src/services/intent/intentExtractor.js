const axios = require('axios');

const extractIntent = async (naturalQuery, collection) => {
  try {
    const prompt = `
You are an expert at converting natural language queries into structured intent for MongoDB operations.

Collection: ${collection}
User Query: "${naturalQuery}"

Extract the following structured intent:
{
  "operation": "aggregate|find|count",
  "filters": [{"field": "fieldName", "operator": "$eq|$gt|$lt|$gte|$lte|$in", "value": "value"}],
  "groupBy": ["field1", "field2"],
  "aggregations": [{"function": "sum|avg|count|min|max", "field": "fieldName", "alias": "aliasName"}],
  "sort": [{"field": "fieldName", "order": 1|-1}],
  "limit": number,
  "timeRange": {"field": "dateField", "start": "ISO date", "end": "ISO date"}
}

Return ONLY valid JSON, no explanation.
`;

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are a MongoDB query intent extractor.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.1
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const intentText = response.data.choices[0].message.content.trim();
    const intent = JSON.parse(intentText);

    return intent;

  } catch (error) {
    console.error('Intent extraction error:', error.message);
    throw new Error('Failed to extract intent from natural language query');
  }
};

module.exports = { extractIntent };
