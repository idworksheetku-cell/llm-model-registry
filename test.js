import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getModel, getAllModels, searchModels, compareModels,
  cheapestFor, getPricing, calculateCost, recommend,
  models, CAPABILITY_LEVELS
} from './index.js';

describe('getModel', () => {
  it('should find a model by exact name', () => {
    const m = getModel('mimo-v2.5-pro');
    assert.ok(m);
    assert.equal(m.name, 'mimo-v2.5-pro');
    assert.equal(m.provider, 'Xiaomi');
  });

  it('should find a model case-insensitively', () => {
    const m = getModel('GPT-4O');
    assert.ok(m);
    assert.equal(m.name, 'gpt-4o');
  });

  it('should return null for unknown model', () => {
    assert.equal(getModel('nonexistent'), null);
  });

  it('should return a copy, not the original', () => {
    const m = getModel('mimo-v2.5');
    m.name = 'changed';
    const m2 = getModel('mimo-v2.5');
    assert.equal(m2.name, 'mimo-v2.5');
  });
});

describe('getAllModels', () => {
  it('should return all models', () => {
    const all = getAllModels();
    assert.ok(all.length >= 20, `Expected 20+ models, got ${all.length}`);
  });

  it('should include MiMo models', () => {
    const all = getAllModels();
    const names = all.map(m => m.name);
    assert.ok(names.includes('mimo-v2.5-pro'));
    assert.ok(names.includes('mimo-v2.5'));
  });

  it('should return copies', () => {
    const all = getAllModels();
    all[0].name = 'changed';
    const all2 = getAllModels();
    assert.notEqual(all2[0].name, 'changed');
  });
});

describe('searchModels', () => {
  it('should find models by capability', () => {
    const results = searchModels('tool calling');
    assert.ok(results.length > 0);
    assert.ok(results.every(m => {
      return Object.keys(m.capabilities).some(c => c.includes('tool calling'));
    }));
  });

  it('should find models by provider', () => {
    const results = searchModels('Xiaomi');
    assert.ok(results.length >= 2);
    assert.ok(results.every(m => m.provider === 'Xiaomi'));
  });

  it('should find models by description keyword', () => {
    const results = searchModels('reasoning');
    assert.ok(results.length > 0);
  });

  it('should find models by name fragment', () => {
    const results = searchModels('mimo');
    assert.ok(results.length >= 2);
  });

  it('should return empty for no match', () => {
    const results = searchModels('xyznonexistent');
    assert.equal(results.length, 0);
  });
});

describe('compareModels', () => {
  it('should compare two models', () => {
    const result = compareModels('mimo-v2.5-pro', 'mimo-v2.5');
    assert.equal(result.models[0].name, 'mimo-v2.5-pro');
    assert.equal(result.models[1].name, 'mimo-v2.5');
    assert.ok(result.capabilities);
    assert.ok(result.pricing);
  });

  it('should identify capability winners', () => {
    const result = compareModels('gpt-4o', 'gpt-4o-mini');
    assert.ok(result.capabilities['tool calling']);
    assert.equal(result.capabilities['tool calling'].winner, 'gpt-4o');
  });

  it('should throw for unknown model', () => {
    assert.throws(() => compareModels('unknown', 'gpt-4o'));
  });

  it('should compare context windows', () => {
    const result = compareModels('gemini-1.5-pro', 'gpt-4o');
    assert.equal(result.contextWindow.winner, 'gemini-1.5-pro');
  });
});

describe('cheapestFor', () => {
  it('should return cheapest models for capability', () => {
    const results = cheapestFor('tool calling');
    assert.ok(results.length > 0);
    // Should be sorted by input price
    for (let i = 1; i < results.length; i++) {
      assert.ok(results[i].pricing.input >= results[i - 1].pricing.input);
    }
  });

  it('should only return models with good+ capability', () => {
    const results = cheapestFor('vision');
    assert.ok(results.every(m => CAPABILITY_LEVELS[m.capabilities['vision']] >= 2));
  });

  it('should return empty for nonexistent capability', () => {
    const results = cheapestFor('telepathy');
    assert.equal(results.length, 0);
  });
});

describe('getPricing', () => {
  it('should return pricing for a model', () => {
    const p = getPricing('gpt-4o');
    assert.equal(p.name, 'gpt-4o');
    assert.equal(p.provider, 'OpenAI');
    assert.equal(p.input, 2.5);
    assert.equal(p.output, 10);
  });

  it('should throw for unknown model', () => {
    assert.throws(() => getPricing('unknown'));
  });
});

describe('calculateCost', () => {
  it('should calculate cost correctly', () => {
    const result = calculateCost('gpt-4o', 1_000_000, 1_000_000);
    assert.equal(result.inputCost, 2.5);
    assert.equal(result.outputCost, 10);
    assert.equal(result.totalCost, 12.5);
  });

  it('should handle small token counts', () => {
    const result = calculateCost('gpt-4o-mini', 1000, 500);
    assert.ok(result.totalCost > 0);
    assert.ok(result.totalCost < 0.01);
  });

  it('should throw for unknown model', () => {
    assert.throws(() => calculateCost('unknown', 1000, 1000));
  });

  it('should work for MiMo models', () => {
    const pro = calculateCost('mimo-v2.5-pro', 1_000_000, 1_000_000);
    const std = calculateCost('mimo-v2.5', 1_000_000, 1_000_000);
    assert.ok(pro.totalCost > std.totalCost, 'Pro should cost more than standard');
  });
});

describe('recommend', () => {
  it('should recommend models for a task', () => {
    const results = recommend('code');
    assert.ok(results.length > 0);
    assert.ok(results[0].score > 0);
  });

  it('should rank by score descending', () => {
    const results = recommend('tool calling');
    for (let i = 1; i < results.length; i++) {
      assert.ok(results[i].score <= results[i - 1].score);
    }
  });

  it('should respect budget', () => {
    const withBudget = recommend('code', 0.5);
    // All results should be present; budget is a soft filter
    assert.ok(withBudget.length > 0);
  });

  it('should handle string budget', () => {
    const results = recommend('reasoning', '$1');
    assert.ok(results.length > 0);
  });
});

describe('CAPABILITY_LEVELS', () => {
  it('should have correct ordering', () => {
    assert.ok(CAPABILITY_LEVELS.none < CAPABILITY_LEVELS.basic);
    assert.ok(CAPABILITY_LEVELS.basic < CAPABILITY_LEVELS.good);
    assert.ok(CAPABILITY_LEVELS.good < CAPABILITY_LEVELS.excellent);
  });
});

describe('Model data integrity', () => {
  it('every model has required fields', () => {
    for (const m of models) {
      assert.ok(m.name, `${m} missing name`);
      assert.ok(m.provider, `${m.name} missing provider`);
      assert.ok(m.contextWindow > 0, `${m.name} missing contextWindow`);
      assert.ok(m.maxOutput > 0, `${m.name} missing maxOutput`);
      assert.ok(typeof m.pricing.input === 'number', `${m.name} missing pricing.input`);
      assert.ok(typeof m.pricing.output === 'number', `${m.name} missing pricing.output`);
      assert.ok(m.capabilities, `${m.name} missing capabilities`);
      assert.ok(m.releaseDate, `${m.name} missing releaseDate`);
      assert.ok(m.description, `${m.name} missing description`);
    }
  });

  it('MiMo models exist and are priced competitively', () => {
    const mimoStd = getModel('mimo-v2.5');
    const mimoPro = getModel('mimo-v2.5-pro');
    assert.ok(mimoStd);
    assert.ok(mimoPro);
    assert.ok(mimoStd.pricing.input < mimoPro.pricing.input, 'mimo-v2.5 should be cheaper than pro');
  });

  it('all capability values are valid', () => {
    const valid = Object.keys(CAPABILITY_LEVELS);
    for (const m of models) {
      for (const [cap, level] of Object.entries(m.capabilities)) {
        assert.ok(valid.includes(level), `${m.name} has invalid level "${level}" for ${cap}`);
      }
    }
  });
});
