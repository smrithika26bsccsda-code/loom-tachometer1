import { Tachometer } from '../js/tachometer.js';
import { Flywheel, applyShaftCoupling } from '../js/flywheel.js';
import { MechanicalSwitch } from '../js/switches.js';
import { EMPManager } from '../js/emp.js';
import { calculateStars, clampScore } from '../js/scoring.js';

export function runMechanicsTests() {
  const results = [];
  const assert = (cond, msg) => results.push({ pass: Boolean(cond), msg });

  const tach = new Tachometer({ id: 0, rpm: 500, minSafe: 400, maxSafe: 600, redline: 800, maxRpm: 1000 });
  assert(tach.isSafe() === true, 'Tachometer reports safe within range');
  tach.adjustRpm(350);
  tach.update(1);
  assert(tach.isRedline() === true, 'Tachometer detects redline');

  const sw = new MechanicalSwitch({ id: 'test', label: '+', type: 'increase', targetIndex: 0, power: 100 });
  assert(sw.activate() === true, 'Switch activates when unlocked');
  sw.lockFor(2);
  assert(sw.activate() === false, 'Locked switch cannot activate');

  const emp = new EMPManager(10, 3);
  emp.update(10.1, sw, [sw]);
  assert(emp.active === true && sw.locked === true, 'EMP locks last used switch');

  const fw0 = new Flywheel({ id: 0, coupledTo: [{ targetIndex: 1, ratio: 0.5 }], overloadThreshold: 800 });
  const fw1 = new Flywheel({ id: 1, coupledTo: [], overloadThreshold: 800 });
  const t0 = new Tachometer({ id: 0, rpm: 400, minSafe: 300, maxSafe: 600, redline: 800 });
  const t1 = new Tachometer({ id: 1, rpm: 400, minSafe: 300, maxSafe: 600, redline: 800 });
  applyShaftCoupling([fw0, fw1], [t0, t1], 0, 100);
  assert(t1.targetRpm === 450, 'Coupled flywheel transfers speed');

  assert(calculateStars(85, 900, 1) === 3, '3-star calculation works');
  assert(clampScore(-50) === 0, 'Score never goes negative');

  return results;
}
