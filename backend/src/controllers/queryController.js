const intentService = require('../services/intent/intentExtractor');
const validatorService = require('../services/validator/schemaValidator');
const queryBuilderService = require('../services/queryBuilder/aggregationBuilder');
const securityService = require('../services/security/securityGuard');
const explainService = require('../services/explain/explainer');
const schemaService = require('../services/schema/schemaExtractor');
const { getDB } = require('../config/database');

const processNaturalQuery = async (req, res) => {
  try {
    const { query, collection, sessionId } = req.body;

    if (!query || !collection) {
      return res.status(400).json({ 
        error: 'Query and collection are required' 
      });
    }

    // Step 1: Extract intent from natural language
    const intent = await intentService.extractIntent(query, collection);

    // Step 2: Validate against schema
    const validation = await validatorService.validate(intent, collection);
    if (!validation.isValid) {
      return res.status(400).json({ 
        error: 'Schema validation failed', 
        details: validation.errors 
      });
    }

    // Step 3: Build aggregation pipeline
    const pipeline = queryBuilderService.buildPipeline(intent);

    // Step 4: Security check
    const securityCheck = securityService.validatePipeline(pipeline);
    if (!securityCheck.isSafe) {
      return res.status(403).json({ 
        error: 'Security check failed', 
        details: securityCheck.violations 
      });
    }

    // Step 5: Execute query
    const db = getDB();
    const results = await db.collection(collection).aggregate(pipeline).toArray();

    // Step 6: Generate explanation
    const explanation = explainService.explain(query, intent, pipeline, results);

    res.json({
      success: true,
      query,
      intent,
      pipeline,
      results,
      explanation,
      metadata: {
        resultCount: results.length,
        complexity: securityCheck.complexity
      }
    });

  } catch (error) {
    console.error('Query processing error:', error);
    res.status(500).json({ 
      error: 'Failed to process query', 
      message: error.message 
    });
  }
};

const getSchema = async (req, res) => {
  try {
    const { collection } = req.body;
    
    if (!collection) {
      return res.status(400).json({ error: 'Collection name is required' });
    }

    const schema = await schemaService.extractSchema(collection);
    res.json({ success: true, schema });

  } catch (error) {
    console.error('Schema extraction error:', error);
    res.status(500).json({ 
      error: 'Failed to extract schema', 
      message: error.message 
    });
  }
};

const listCollections = async (req, res) => {
  try {
    const db = getDB();
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    res.json({ success: true, collections: collectionNames });

  } catch (error) {
    console.error('List collections error:', error);
    res.status(500).json({ 
      error: 'Failed to list collections', 
      message: error.message 
    });
  }
};

module.exports = {
  processNaturalQuery,
  getSchema,
  listCollections
};
