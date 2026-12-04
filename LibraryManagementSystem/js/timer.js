// Measures only the synchronous algorithm callback, not user interaction or rendering.
export function measureExecution(callback) {
  const startTime = performance.now();
  const result = callback();
  const endTime = performance.now();

  return {
    result,
    milliseconds: (endTime - startTime).toFixed(4)
  };
}
