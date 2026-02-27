const explain = (naturalQuery, intent, pipeline, results) => {
  const steps = [];

  // Explain intent extraction
  steps.push(`Interpreted your query: "${naturalQuery}"`);
  steps.push(`Operation type: ${intent.operation}`);

  // Explain filters
  if (intent.filters && intent.filters.length > 0) {
    const filterDesc = intent.filters
      .map(f => `${f.field} ${f.operator} ${f.value}`)
      .join(', ');
    steps.push(`Applied filters: ${filterDesc}`);
  }

  // Explain aggregations
  if (intent.aggregations && intent.aggregations.length > 0) {
    const aggDesc = intent.aggregations
      .map(a => `${a.function}(${a.field || 'all'}) as ${a.alias}`)
      .join(', ');
    steps.push(`Calculated: ${aggDesc}`);
  }

  // Explain grouping
  if (intent.groupBy && intent.groupBy.length > 0) {
    steps.push(`Grouped by: ${intent.groupBy.join(', ')}`);
  }

  // Explain results
  steps.push(`Found ${results.length} result(s)`);

  return {
    summary: `Successfully processed your query and returned ${results.length} result(s)`,
    steps,
    pipeline: pipeline.map((stage, idx) => ({
      step: idx + 1,
      operation: Object.keys(stage)[0],
      description: describeStage(stage)
    }))
  };
};

const describeStage = (stage) => {
  const [op, value] = Object.entries(stage)[0];
  
  switch (op) {
    case '$match':
      return `Filter documents matching: ${JSON.stringify(value)}`;
    case '$group':
      return `Group documents and calculate aggregations`;
    case '$sort':
      return `Sort results by: ${JSON.stringify(value)}`;
    case '$limit':
      return `Limit results to ${value} documents`;
    default:
      return `Apply ${op} operation`;
  }
};

module.exports = { explain };
