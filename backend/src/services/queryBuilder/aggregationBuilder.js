const buildPipeline = (intent) => {
  const pipeline = [];

  // Add $match stage for filters
  if (intent.filters && intent.filters.length > 0) {
    const matchStage = {};
    
    for (const filter of intent.filters) {
      matchStage[filter.field] = { [filter.operator]: filter.value };
    }
    
    pipeline.push({ $match: matchStage });
  }

  // Add time range filter
  if (intent.timeRange) {
    const timeMatch = {
      [intent.timeRange.field]: {
        $gte: new Date(intent.timeRange.start),
        $lte: new Date(intent.timeRange.end)
      }
    };
    pipeline.push({ $match: timeMatch });
  }

  // Add $group stage
  if (intent.groupBy || intent.aggregations) {
    const groupStage = {
      _id: {}
    };

    if (intent.groupBy) {
      for (const field of intent.groupBy) {
        groupStage._id[field] = `$${field}`;
      }
    } else {
      groupStage._id = null;
    }

    if (intent.aggregations) {
      for (const agg of intent.aggregations) {
        const aggFunction = `$${agg.function}`;
        groupStage[agg.alias] = agg.field 
          ? { [aggFunction]: `$${agg.field}` }
          : { [aggFunction]: 1 };
      }
    }

    pipeline.push({ $group: groupStage });
  }

  // Add $sort stage
  if (intent.sort && intent.sort.length > 0) {
    const sortStage = {};
    for (const sort of intent.sort) {
      sortStage[sort.field] = sort.order;
    }
    pipeline.push({ $sort: sortStage });
  }

  // Add $limit stage
  if (intent.limit) {
    pipeline.push({ $limit: intent.limit });
  }

  return pipeline;
};

module.exports = { buildPipeline };
