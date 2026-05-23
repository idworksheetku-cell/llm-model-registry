#!/usr/bin/env node

import { getAllModels, searchModels, compareModels, cheapestFor, calculateCost, recommend, getPricing } from './index.js';

const args = process.argv.slice(2);
const command = args[0];

function pad(str, len) {
  return String(str).padEnd(len);
}

function printTable(rows, cols) {
  const widths = cols.map(c => Math.max(c.label.length, ...rows.map(r => String(c.fn(r)).length)));
  const header = cols.map((c, i) => pad(c.label, widths[i])).join('  ');
  const sep = cols.map((_, i) => '─'.repeat(widths[i])).join('──');
  console.log(header);
  console.log(sep);
  for (const row of rows) {
    console.log(cols.map((c, i) => pad(c.fn(row), widths[i])).join('  '))
  }
}

if (!command || command === 'help') {
  console.log(`
llm-model-registry — LLM model capabilities & pricing

Commands:
  list                       List all models
  search <query>             Search models by name, capability, or provider
  compare <model-a> <model-b> Side-by-side model comparison
  cheapest <capability>      Find cheapest model with capability
  pricing <model>            Show pricing for a model
  recommend <task> [budget]  Recommend best model for a task
  cost <model> <in> <out>    Calculate cost for token counts

Examples:
  llm-models list
  llm-models search "tool calling"
  llm-models compare mimo-v2.5-pro mimo-v2.5
  llm-models cheapest "tool calling"
  llm-models cost gpt-4o 10000 5000
  llm-models recommend "code" 1
`);
  process.exit(0);
}

if (command === 'list') {
  const all = getAllModels();
  console.log(`\n${all.length} models in registry:\n`);
  printTable(all, [
    { label: 'Name', fn: m => m.name },
    { label: 'Provider', fn: m => m.provider },
    { label: 'Context', fn: m => (m.contextWindow / 1000) + 'k' },
    { label: 'Input $/1M', fn: m => '$' + m.pricing.input },
    { label: 'Output $/1M', fn: m => '$' + m.pricing.output },
  ]);
  console.log();
}

else if (command === 'search') {
  const query = args.slice(1).join(' ');
  if (!query) { console.error('Usage: llm-models search <query>'); process.exit(1); }
  const results = searchModels(query);
  console.log(`\n${results.length} models matching "${query}":\n`);
  printTable(results, [
    { label: 'Name', fn: m => m.name },
    { label: 'Provider', fn: m => m.provider },
    { label: 'Input $/1M', fn: m => '$' + m.pricing.input },
    { label: 'Description', fn: m => m.description },
  ]);
  console.log();
}

else if (command === 'compare') {
  if (args.length < 3) { console.error('Usage: llm-models compare <model-a> <model-b>'); process.exit(1); }
  const result = compareModels(args[1], args[2]);
  const [a, b] = result.models;
  console.log(`\nComparing: ${a.name} vs ${b.name}\n`);
  console.log('Pricing ($/1M tokens):');
  console.log(`  ${a.name}: $${a.pricing.input} in / $${a.pricing.output} out`);
  console.log(`  ${b.name}: $${b.pricing.input} in / $${b.pricing.output} out`);
  console.log(`  ${result.pricing.inputCostRatio}\n`);
  console.log('Capabilities:');
  for (const [cap, data] of Object.entries(result.capabilities)) {
    const win = data.winner ? ` ← ${data.winner}` : ' (tie)';
    console.log(`  ${cap}: ${a.name}=${data[a.name]} | ${b.name}=${data[b.name]}${win}`);
  }
  console.log(`\nContext Window: ${a.name}=${a.contextWindow} | ${b.name}=${b.contextWindow} (winner: ${result.contextWindow.winner})\n`);
}

else if (command === 'cheapest') {
  const cap = args.slice(1).join(' ');
  if (!cap) { console.error('Usage: llm-models cheapest <capability>'); process.exit(1); }
  const results = cheapestFor(cap);
  console.log(`\nCheapest models with "${cap}" (good+):\n`);
  printTable(results.slice(0, 10), [
    { label: 'Name', fn: m => m.name },
    { label: 'Provider', fn: m => m.provider },
    { label: 'Input $/1M', fn: m => '$' + m.pricing.input },
    { label: 'Level', fn: m => {
      for (const [c, l] of Object.entries(m.capabilities)) {
        if (c.toLowerCase().includes(cap.toLowerCase())) return `${c}: ${l}`;
      }
      return '-';
    }},
  ]);
  console.log();
}

else if (command === 'pricing') {
  if (!args[1]) { console.error('Usage: llm-models pricing <model>'); process.exit(1); }
  const p = getPricing(args[1]);
  console.log(`\nPricing for ${p.name} (${p.provider}):`);
  console.log(`  Input:  $${p.input} per 1M tokens`);
  console.log(`  Output: $${p.output} per 1M tokens\n`);
}

else if (command === 'cost') {
  if (args.length < 4) { console.error('Usage: llm-models cost <model> <input-tokens> <output-tokens>'); process.exit(1); }
  const result = calculateCost(args[1], parseInt(args[2]), parseInt(args[3]));
  console.log(`\nCost estimate for ${result.model}:`);
  console.log(`  Input:  ${result.inputTokens.toLocaleString()} tokens = $${result.inputCost}`);
  console.log(`  Output: ${result.outputTokens.toLocaleString()} tokens = $${result.outputCost}`);
  console.log(`  Total:  $${result.totalCost}\n`);
}

else if (command === 'recommend') {
  if (!args[1]) { console.error('Usage: llm-models recommend <task> [budget-per-1M-input]'); process.exit(1); }
  const budget = args[2] || undefined;
  const results = recommend(args[1], budget);
  console.log(`\nTop recommendations for "${args[1]}"${budget ? ` (budget: $${budget}/1M input)` : ''}:\n`);
  results.forEach((m, i) => {
    console.log(`  ${i + 1}. ${m.name} (${m.provider}) — score: ${m.score}`);
    console.log(`     $${m.pricing.input}/$${m.pricing.output} per 1M tokens`);
    console.log(`     ${m.description}`);
    console.log();
  });
}

else {
  console.error(`Unknown command: ${command}. Run "llm-models help" for usage.`);
  process.exit(1);
}
