const UNSAFE_OPERATORS = ['$where', '$function', '$accumulator', '$out', '$merge'];
const MAX_COMPLEXITY = 10;

const validatePipeline = (pipeline) => {
  const violations = [];
  let complexity = 0;

  for (const stage of pipeline) {
    // Check for unsafe operators
    const stageStr = JSON.stringify(stage);
    for (const unsafeOp of UNSAFE_OPERATORS) {
      if (stageStr.includes(unsafeOp)) {
        violations.push(`Unsafe operator detected: ${unsafeOp}`);
      }
    }

    // Calculate complexity
    complexity += Object.keys(stage).length;
  }

  // Check complexity threshold
  if (complexity > MAX_COMPLEXITY) {
    violations.push(`Query complexity (${complexity}) exceeds maximum allowed (${MAX_COMPLEXITY})`);
  }

  return {
    isSafe: violations.length === 0,
    violations,
    complexity
  };
};

module.exports = { validatePipeline };
