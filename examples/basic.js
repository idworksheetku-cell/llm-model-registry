import {
  getModel, searchModels, compareModels, cheapestFor,
  calculateCost, recommend, getAllModels
} from '../index.js';

console.log('=== llm-model-registry Demo ===\n');

// 1. List all models
const all = getAllModels();
console.log(`Registry contains ${all.length} models\n`);

// 2. Search for models with tool calling
console.log('--- Models with "tool calling" ---');
const toolCallers = searchModels('tool calling');
console.log(`Found ${toolCallers.length} models\n`);

// 3. Compare MiMo models
console.log('--- Compare: mimo-v2.5-pro vs mimo-v2.5 ---');
const cmp = compareModels('mimo-v2.5-pro', 'mimo-v2.5');
console.log(`Pricing comparison: ${cmp.pricing.inputCostRatio}`);
console.log(`Context window winner: ${cmp.contextWindow.winner}\n`);

// 4. Cheapest for code
console.log('--- Cheapest models for "code" ---');
const cheapCode = cheapestFor('code');
cheapCode.slice(0, 3).forEach((m, i) => {
  console.log(`  ${i + 1}. ${m.name} — $${m.pricing.input}/$${m.pricing.output} per 1M tokens`);
});
console.log();

// 5. Cost calculation
console.log('--- Cost Estimate: 50k input / 20k output tokens ---');
['mimo-v2.5', 'mimo-v2.5-pro', 'gpt-4o', 'claude-3.5-sonnet'].forEach(name => {
  const cost = calculateCost(name, 50000, 20000);
  console.log(`  ${cost.model}: $${cost.totalCost}`);
});
console.log();

// 6. Recommendation
console.log('--- Recommend model for "reasoning" under $2/1M input ---');
const recs = recommend('reasoning', 2);
recs.slice(0, 3).forEach((m, i) => {
  console.log(`  ${i + 1}. ${m.name} (score: ${m.score}) — $${m.pricing.input}/$${m.pricing.output}`);
});
console.log();

// 7. Model details
console.log('--- Model Details: mimo-v2.5-pro ---');
const mimoPro = getModel('mimo-v2.5-pro');
console.log(`  Provider: ${mimoPro.provider}`);
console.log(`  Context: ${mimoPro.contextWindow.toLocaleString()} tokens`);
console.log(`  Pricing: $${mimoPro.pricing.input} in / $${mimoPro.pricing.output} out`);
console.log(`  Capabilities:`, Object.entries(mimoPro.capabilities)
  .map(([k, v]) => `${k}=${v}`).join(', '));
