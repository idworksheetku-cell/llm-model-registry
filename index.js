/**
 * llm-model-registry
 * LLM model capabilities, pricing, and recommendations. Zero dependencies.
 */

// Capability levels: none, basic, good, excellent
const models = [
  // ===== Xiaomi MiMo =====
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
    description: 'Xiaomi flagship reasoning model. Top-tier at code, math, and complex reasoning tasks.',
  },
  {
    name: 'mimo-v2.5',
    provider: 'Xiaomi',
    contextWindow: 131072,
    maxOutput: 32768,
    pricing: { input: 0.01, output: 0.04 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'none',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'good',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2025-04',
    description: 'Xiaomi efficient model. 45x cheaper than pro with solid general capabilities.',
  },

  // ===== OpenAI =====
  {
    name: 'gpt-4o',
    provider: 'OpenAI',
    contextWindow: 128000,
    maxOutput: 16384,
    pricing: { input: 2.5, output: 10 },
    capabilities: {
      'tool calling': 'excellent',
      'vision': 'excellent',
      'json mode': 'excellent',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'excellent',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-05',
    description: 'OpenAI flagship multimodal model. Great all-rounder with vision.',
  },
  {
    name: 'gpt-4o-mini',
    provider: 'OpenAI',
    contextWindow: 128000,
    maxOutput: 16384,
    pricing: { input: 0.15, output: 0.6 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'good',
      'json mode': 'excellent',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'good',
      'reasoning': 'basic',
      'math': 'basic',
    },
    releaseDate: '2024-07',
    description: 'OpenAI small fast model. Best budget option for simple tasks.',
  },
  {
    name: 'o1',
    provider: 'OpenAI',
    contextWindow: 200000,
    maxOutput: 100000,
    pricing: { input: 15, output: 60 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'basic',
      'json mode': 'good',
      'streaming': 'basic',
      'thinking': 'excellent',
      'code': 'excellent',
      'reasoning': 'excellent',
      'math': 'excellent',
    },
    releaseDate: '2024-12',
    description: 'OpenAI reasoning model. Best for complex multi-step problems.',
  },
  {
    name: 'o3-mini',
    provider: 'OpenAI',
    contextWindow: 200000,
    maxOutput: 100000,
    pricing: { input: 1.1, output: 4.4 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'none',
      'json mode': 'good',
      'streaming': 'basic',
      'thinking': 'excellent',
      'code': 'excellent',
      'reasoning': 'excellent',
      'math': 'excellent',
    },
    releaseDate: '2025-01',
    description: 'OpenAI efficient reasoning model. Great reasoning at lower cost.',
  },

  // ===== Anthropic =====
  {
    name: 'claude-3.5-sonnet',
    provider: 'Anthropic',
    contextWindow: 200000,
    maxOutput: 8192,
    pricing: { input: 3, output: 15 },
    capabilities: {
      'tool calling': 'excellent',
      'vision': 'excellent',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'excellent',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-10',
    description: 'Anthropic balanced model. Excellent at code and instruction following.',
  },
  {
    name: 'claude-3-opus',
    provider: 'Anthropic',
    contextWindow: 200000,
    maxOutput: 4096,
    pricing: { input: 15, output: 75 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'good',
      'json mode': 'basic',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'good',
      'reasoning': 'excellent',
      'math': 'good',
    },
    releaseDate: '2024-02',
    description: 'Anthropic top-tier model. Best for complex analysis and long-form writing.',
  },
  {
    name: 'claude-3-haiku',
    provider: 'Anthropic',
    contextWindow: 200000,
    maxOutput: 4096,
    pricing: { input: 0.25, output: 1.25 },
    capabilities: {
      'tool calling': 'basic',
      'vision': 'basic',
      'json mode': 'basic',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'basic',
      'reasoning': 'basic',
      'math': 'basic',
    },
    releaseDate: '2024-03',
    description: 'Anthropic fast cheap model. Good for simple high-volume tasks.',
  },

  // ===== DeepSeek =====
  {
    name: 'deepseek-v3',
    provider: 'DeepSeek',
    contextWindow: 65536,
    maxOutput: 8192,
    pricing: { input: 0.27, output: 1.1 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'none',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'excellent',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-12',
    description: 'DeepSeek general model. Excellent code quality at low price.',
  },
  {
    name: 'deepseek-r1',
    provider: 'DeepSeek',
    contextWindow: 65536,
    maxOutput: 8192,
    pricing: { input: 0.55, output: 2.19 },
    capabilities: {
      'tool calling': 'basic',
      'vision': 'none',
      'json mode': 'basic',
      'streaming': 'basic',
      'thinking': 'excellent',
      'code': 'excellent',
      'reasoning': 'excellent',
      'math': 'excellent',
    },
    releaseDate: '2025-01',
    description: 'DeepSeek reasoning model. Chain-of-thought specialist at low cost.',
  },

  // ===== Google =====
  {
    name: 'gemini-2.0-flash',
    provider: 'Google',
    contextWindow: 1048576,
    maxOutput: 8192,
    pricing: { input: 0.1, output: 0.4 },
    capabilities: {
      'tool calling': 'excellent',
      'vision': 'excellent',
      'json mode': 'excellent',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'good',
      'reasoning': 'good',
      'math': 'basic',
    },
    releaseDate: '2025-02',
    description: 'Google fast model. Huge context window, great for multimodal tasks.',
  },
  {
    name: 'gemini-1.5-pro',
    provider: 'Google',
    contextWindow: 2097152,
    maxOutput: 8192,
    pricing: { input: 1.25, output: 5 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'excellent',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'good',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-09',
    description: 'Google long-context model. 2M token context window for massive documents.',
  },

  // ===== Meta =====
  {
    name: 'llama-3.1-70b',
    provider: 'Meta',
    contextWindow: 131072,
    maxOutput: 4096,
    pricing: { input: 0.35, output: 0.4 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'none',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'good',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-07',
    description: 'Meta open-source large model. Best open-weight option for self-hosting.',
  },
  {
    name: 'llama-3.1-8b',
    provider: 'Meta',
    contextWindow: 131072,
    maxOutput: 4096,
    pricing: { input: 0.05, output: 0.08 },
    capabilities: {
      'tool calling': 'basic',
      'vision': 'none',
      'json mode': 'basic',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'basic',
      'reasoning': 'basic',
      'math': 'basic',
    },
    releaseDate: '2024-07',
    description: 'Meta small open-source model. Great for edge deployment and fine-tuning.',
  },

  // ===== Mistral =====
  {
    name: 'mistral-large',
    provider: 'Mistral',
    contextWindow: 128000,
    maxOutput: 4096,
    pricing: { input: 2, output: 6 },
    capabilities: {
      'tool calling': 'excellent',
      'vision': 'none',
      'json mode': 'excellent',
      'streaming': 'excellent',
      'thinking': 'basic',
      'code': 'excellent',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-11',
    description: 'Mistral flagship model. Excellent for European data sovereignty needs.',
  },
  {
    name: 'mistral-small',
    provider: 'Mistral',
    contextWindow: 32000,
    maxOutput: 4096,
    pricing: { input: 0.1, output: 0.3 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'none',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'good',
      'reasoning': 'basic',
      'math': 'basic',
    },
    releaseDate: '2024-09',
    description: 'Mistral small fast model. Budget option with strong tool calling.',
  },

  // ===== Additional models =====
  {
    name: 'gpt-4-turbo',
    provider: 'OpenAI',
    contextWindow: 128000,
    maxOutput: 4096,
    pricing: { input: 10, output: 30 },
    capabilities: {
      'tool calling': 'excellent',
      'vision': 'excellent',
      'json mode': 'excellent',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'excellent',
      'reasoning': 'good',
      'math': 'good',
    },
    releaseDate: '2024-04',
    description: 'OpenAI previous flagship. Being superseded by GPT-4o.',
  },
  {
    name: 'claude-3.5-haiku',
    provider: 'Anthropic',
    contextWindow: 200000,
    maxOutput: 8192,
    pricing: { input: 0.8, output: 4 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'good',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'good',
      'reasoning': 'basic',
      'math': 'basic',
    },
    releaseDate: '2024-11',
    description: 'Anthropic fast model. Good balance of speed, cost, and quality.',
  },
  {
    name: 'deepseek-v3-chat',
    provider: 'DeepSeek',
    contextWindow: 65536,
    maxOutput: 8192,
    pricing: { input: 0.14, output: 0.28 },
    capabilities: {
      'tool calling': 'good',
      'vision': 'none',
      'json mode': 'good',
      'streaming': 'excellent',
      'thinking': 'none',
      'code': 'good',
      'reasoning': 'basic',
      'math': 'basic',
    },
    releaseDate: '2025-01',
    description: 'DeepSeek fast chat model. Cheapest option for simple conversations.',
  },
  {
    name: 'gemini-2.0-pro',
    provider: 'Google',
    contextWindow: 2097152,
    maxOutput: 8192,
    pricing: { input: 1.25, output: 5 },
    capabilities: {
      'tool calling': 'excellent',
      'vision': 'excellent',
      'json mode': 'excellent',
      'streaming': 'excellent',
      'thinking': 'good',
      'code': 'excellent',
      'reasoning': 'excellent',
      'math': 'good',
    },
    releaseDate: '2025-03',
    description: 'Google flagship model. 2M context with strong reasoning.',
  },
];

const CAPABILITY_LEVELS = { none: 0, basic: 1, good: 2, excellent: 3 };

function getModel(name) {
  const m = models.find(m => m.name === name || m.name.toLowerCase() === name.toLowerCase());
  return m ? { ...m } : null;
}

function getAllModels() {
  return models.map(m => ({ ...m }));
}

function searchModels(query) {
  const q = query.toLowerCase();
  return models.filter(m => {
    // Check name, provider, description
    if (m.name.toLowerCase().includes(q)) return true;
    if (m.provider.toLowerCase().includes(q)) return true;
    if (m.description.toLowerCase().includes(q)) return true;
    // Check capabilities
    for (const [cap, level] of Object.entries(m.capabilities)) {
      if (cap.toLowerCase().includes(q)) return true;
      if (level === q) return true;
    }
    return false;
  }).map(m => ({ ...m }));
}

function compareModels(nameA, nameB) {
  const a = getModel(nameA);
  const b = getModel(nameB);
  if (!a) throw new Error(`Model "${nameA}" not found`);
  if (!b) throw new Error(`Model "${nameB}" not found`);

  const allCaps = new Set([...Object.keys(a.capabilities), ...Object.keys(b.capabilities)]);
  const capabilities = {};
  for (const cap of allCaps) {
    const aLevel = a.capabilities[cap] || 'none';
    const bLevel = b.capabilities[cap] || 'none';
    let winner = null;
    if (CAPABILITY_LEVELS[aLevel] > CAPABILITY_LEVELS[bLevel]) winner = a.name;
    else if (CAPABILITY_LEVELS[bLevel] > CAPABILITY_LEVELS[aLevel]) winner = b.name;
    capabilities[cap] = { [a.name]: aLevel, [b.name]: bLevel, winner };
  }

  const costRatio = b.pricing.input > 0 ? (a.pricing.input / b.pricing.input).toFixed(1) : 'N/A';

  return {
    models: [a, b],
    capabilities,
    pricing: {
      [a.name]: a.pricing,
      [b.name]: b.pricing,
      inputCostRatio: `${a.name} is ${costRatio}x the input cost of ${b.name}`,
    },
    contextWindow: {
      [a.name]: a.contextWindow,
      [b.name]: b.contextWindow,
      winner: a.contextWindow > b.contextWindow ? a.name : b.contextWindow > a.contextWindow ? b.name : 'tie',
    },
  };
}

function cheapestFor(capability) {
  const capLower = capability.toLowerCase();
  const matching = models.filter(m => {
    for (const [cap, level] of Object.entries(m.capabilities)) {
      if (cap.toLowerCase().includes(capLower) && CAPABILITY_LEVELS[level] >= 2) return true;
    }
    return false;
  });

  return matching
    .sort((a, b) => a.pricing.input - b.pricing.input)
    .map(m => ({ ...m }));
}

function getPricing(name) {
  const m = getModel(name);
  if (!m) throw new Error(`Model "${name}" not found`);
  return { name: m.name, provider: m.provider, ...m.pricing };
}

function calculateCost(modelName, inputTokens, outputTokens) {
  const m = getModel(modelName);
  if (!m) throw new Error(`Model "${modelName}" not found`);
  const inputCost = (inputTokens / 1_000_000) * m.pricing.input;
  const outputCost = (outputTokens / 1_000_000) * m.pricing.output;
  return {
    model: m.name,
    inputTokens,
    outputTokens,
    inputCost: Math.round(inputCost * 1000000) / 1000000,
    outputCost: Math.round(outputCost * 1000000) / 1000000,
    totalCost: Math.round((inputCost + outputCost) * 1000000) / 1000000,
  };
}

function recommend(task, budget) {
  const taskLower = task.toLowerCase();
  const budgetNum = typeof budget === 'string' ? parseFloat(budget.replace(/[^0-9.]/g, '')) : budget;

  // Score each model for the task
  const scored = models.map(m => {
    let score = 0;
    for (const [cap, level] of Object.entries(m.capabilities)) {
      if (taskLower.includes(cap.toLowerCase()) || cap.toLowerCase().includes(taskLower)) {
        score += CAPABILITY_LEVELS[level] * 2;
      }
      // Also check description match
      if (m.description.toLowerCase().includes(taskLower)) score += 1;
      if (m.name.toLowerCase().includes(taskLower)) score += 2;
    }
    // General quality bonus
    const avgLevel = Object.values(m.capabilities).reduce((s, l) => s + CAPABILITY_LEVELS[l], 0) / Object.keys(m.capabilities).length;
    score += avgLevel;

    // Budget penalty
    if (budgetNum && m.pricing.input > budgetNum) {
      score -= (m.pricing.input - budgetNum) * 2;
    }

    return { ...m, score: Math.round(score * 100) / 100 };
  });

  return scored
    .filter(m => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

export {
  models,
  getModel,
  getAllModels,
  searchModels,
  compareModels,
  cheapestFor,
  getPricing,
  calculateCost,
  recommend,
  CAPABILITY_LEVELS,
};
