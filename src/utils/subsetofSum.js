export function findProteinCombinations(targetP, sources, excludedNames = []) {
    // Filter out excluded sources
    const filteredSources = sources.filter(source => !excludedNames.includes(source.name));
    const res = [];

    function backtrack(index, currentCombo, currentSum) {
    if (currentSum === targetP) {
      res.push([...currentCombo]);
      return;
    }
    if (currentSum > targetP || index >= filteredSources.length) {
      return;
    }
    
    // Include current source
    currentCombo.push(filteredSources[index]);
    backtrack(index + 1, currentCombo, currentSum + filteredSources[index].protein);
    currentCombo.pop();
    
    // Exclude current source
    backtrack(index + 1, currentCombo, currentSum);
  }
  
  backtrack(0, [], 0);
  return res; 
}