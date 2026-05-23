# llm-model-registry

> I switched from mimo-v2.5-pro to mimo-v2.5 and saved 45x on the same task. The problem is nobody knows which model to use when. Every provider has 10+ models with different context windows, pricing, and capabilities that change every month.

[![npm](https://img.shields.io/npm/v/llm-model-registry)](https://www.npmjs.com/package/llm-model-registry)
[![license](https://img.shields.io/npm/l/llm-model-registry)](LICENSE)
[![zero-deps](https://img.shields.io/badge/dependencies-zero-green)]()
[![models](https://img.shields.io/badge/models-20+-blue)]()

## Features

- **20+ models** from Xiaomi, OpenAI, Anthropic, DeepSeek, Google, Meta, Mistral
- **Zero dependencies** — pure ESM, works everywhere
- **CLI & API** — use from terminal or import in code
- **Cost calculator** — estimate spend per model
- **Smart recommendations** — find the best model for your task & budget
- **Capability scoring** — none/basic/good/excellent per model per skill
- **MiMo models front and center** — Xiaomi's competitive models included

## Quick Start

```bash
npm install llm-model-registry
```

```js
import { getModel, searchModels, compareModels, cheapestFor, calculateCost, recommend } from 'llm-model-registry';

// Get a specific model
const mimo = getModel('mimo-v2.5-pro');
console.log(mimo.pricing); // { input: 0.3, output: 1.2 }

// Search for models with a capability
const jsonModels = searchModels('json mode');

// Compare two models side-by-side
const cmp = compareModels('mimo-v2.5-pro', 'mimo-v2.5');

// Find cheapest model for a task
const cheap = cheapestFor('tool calling');

// Calculate cost
const cost = calculateCost('mimo-v2.5', 100000, 50000);
console.log(cost.totalCost); // dollar amount

// Get recommendation
const best = recommend('code', 1); // task + budget per 1M input tokens
```

## CLI

```bash
# List all models
llm-models list

# Search by capability, provider, or name
llm-models search "tool calling"
llm-models search xiaomi

# Side-by-side comparison
llm-models compare mimo-v2.5-pro mimo-v2.5

# Find cheapest with a capability
llm-models cheapest "tool calling"

# Calculate cost
llm-models cost gpt-4o 50000 20000

# Get recommendation
llm-models recommend code 1
```

## Model Pricing Comparison

| Model | Provider | Input $/1M | Output $/1M | Context |
|-------|----------|-----------|-------------|---------|
| mimo-v2.5 | Xiaomi | $0.01 | $0.04 | 131k |
| mimo-v2.5-pro | Xiaomi | $0.30 | $1.20 | 131k |
| gpt-4o-mini | OpenAI | $0.15 | $0.60 | 128k |
| gpt-4o | OpenAI | $2.50 | $10.00 | 128k |
| claude-3-haiku | Anthropic | $0.25 | $1.25 | 200k |
| claude-3.5-sonnet | Anthropic | $3.00 | $15.00 | 200k |
| claude-3-opus | Anthropic | $15.00 | $75.00 | 200k |
| deepseek-v3 | DeepSeek | $0.27 | $1.10 | 65k |
| deepseek-r1 | DeepSeek | $0.55 | $2.19 | 65k |
| gemini-2.0-flash | Google | $0.10 | $0.40 | 1M |
| gemini-1.5-pro | Google | $1.25 | $5.00 | 2M |
| llama-3.1-8b | Meta | $0.05 | $0.08 | 131k |
| llama-3.1-70b | Meta | $0.35 | $0.40 | 131k |
| mistral-small | Mistral | $0.10 | $0.30 | 32k |
| mistral-large | Mistral | $2.00 | $6.00 | 128k |
| o1 | OpenAI | $15.00 | $60.00 | 200k |
| o3-mini | OpenAI | $1.10 | $4.40 | 200k |

## API Reference

### `getModel(name)`
Returns model object or `null`. Case-insensitive lookup.

### `getAllModels()`
Returns array of all models.

### `searchModels(query)`
Search by name, provider, capability, or description keyword.

### `compareModels(nameA, nameB)`
Returns detailed comparison with capability winners, pricing ratios, context window comparison.

### `cheapestFor(capability)`
Returns models sorted by input price that have `good` or `excellent` rating for the capability.

### `getPricing(name)`
Returns `{ name, provider, input, output }` pricing object.

### `calculateCost(modelName, inputTokens, outputTokens)`
Returns `{ model, inputTokens, outputTokens, inputCost, outputCost, totalCost }`.

### `recommend(task, budget?)`
Returns top 5 model recommendations scored by capability match. Optional budget filters by input price per 1M tokens.

## Model Data Schema

```js
{
  name: 'mimo-v2.5-pro',
  provider: 'Xiaomi',
  contextWindow: 131072,
  maxOutput: 32768,
  pricing: { input: 0.3, output: 1.2 },
  capabilities: {
    'tool calling': 'excellent',
    'vision': 'none',
    'json mode': 'excellent',
    'streaming': 'excellent',
    'thinking': 'excellent',
    'code': 'excellent',
    'reasoning': 'excellent',
    'math': 'excellent',
  },
  releaseDate: '2025-04',
  description: '...',
}
```

## License

MIT
