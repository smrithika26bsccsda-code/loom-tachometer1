import { LEVELS, getLevelConfig } from '../js/levels.js';

export function runLevelTests() {
  const results = [];
  const assert = (cond, msg) => results.push({ pass: Boolean(cond), msg });

  assert(LEVELS.length === 6, 'Exactly 6 levels exist');
  for (let i = 1; i <= 6; i++) {
    const lvl = getLevelConfig(i);
    assert(lvl.id === i, `Level ${i} has matching id`);
    assert(lvl.tachometers.length === i, `Level ${i} has ${i} tachometer(s)`);
    assert(lvl.flywheels.length === i, `Level ${i} has ${i} flywheel(s)`);
    assert(lvl.switches.length >= 2, `Level ${i} has interactive switches`);
  }
  return results;
}
