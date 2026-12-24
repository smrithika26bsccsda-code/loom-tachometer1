export const LEVELS = [
  {
    id: 1,
    name: 'The First Rotation',
    difficulty: 'Easy',
    description: 'Start the main shaft and maintain safe RPM for 15 seconds.',
    cycleDuration: 15,
    cyclesRequired: 1,
    minStability: 0,
    driftRate: 8,
    empInterval: 0,
    empDuration: 0,
    threadCount: 0,
    tachometers: [
      { id: 0, label: 'Main Shaft', rpm: 180, minSafe: 420, maxSafe: 680, redline: 840, maxRpm: 1000 }
    ],
    flywheels: [
      { id: 0, size: 42, coupledTo: [], overloadThreshold: 820 }
    ],
    switches: [
      { id: 's1-up', label: '+ Speed', type: 'increase', targetIndex: 0, power: 110 },
      { id: 's1-dn', label: '- Speed', type: 'decrease', targetIndex: 0, power: 110 },
      { id: 's1-brk', label: 'BRAKE', type: 'brake', targetIndex: 0, power: 220 }
    ]
  },
  {
    id: 2,
    name: 'Connected Flywheels',
    difficulty: 'Easy-Medium',
    description: 'Balance two coupled shafts and keep both flywheels within safe limits.',
    cycleDuration: 10,
    cyclesRequired: 2,
    minStability: 0,
    driftRate: 12,
    empInterval: 0,
    empDuration: 0,
    threadCount: 1,
    tachometers: [
      { id: 0, label: 'Drive Shaft A', rpm: 220, minSafe: 450, maxSafe: 650, redline: 820, maxRpm: 1000 },
      { id: 1, label: 'Weft Shaft B', rpm: 200, minSafe: 360, maxSafe: 560, redline: 780, maxRpm: 1000 }
    ],
    flywheels: [
      { id: 0, size: 40, coupledTo: [{ targetIndex: 1, ratio: 0.45 }], overloadThreshold: 800 },
      { id: 1, size: 34, coupledTo: [{ targetIndex: 0, ratio: 0.35 }], overloadThreshold: 760 }
    ],
    switches: [
      { id: 's2-a-up', label: 'A +', type: 'increase', targetIndex: 0, power: 100 },
      { id: 's2-a-dn', label: 'A -', type: 'decrease', targetIndex: 0, power: 100 },
      { id: 's2-b-up', label: 'B +', type: 'increase', targetIndex: 1, power: 100 },
      { id: 's2-b-dn', label: 'B -', type: 'decrease', targetIndex: 1, power: 100 },
      { id: 's2-brk', label: 'BRAKE', type: 'brake', targetIndex: 0, power: 180 }
    ]
  },
  {
    id: 3,
    name: 'EMP Interference',
    difficulty: 'Medium',
    description: 'Stabilize three shafts while periodic EMP pulses lock your last used switch.',
    cycleDuration: 12,
    cyclesRequired: 2,
    minStability: 0,
    driftRate: 15,
    empInterval: 11,
    empDuration: 4,
    threadCount: 2,
    tachometers: [
      { id: 0, label: 'Warp A', rpm: 240, minSafe: 440, maxSafe: 640, redline: 820, maxRpm: 1000 },
      { id: 1, label: 'Weft B', rpm: 220, minSafe: 400, maxSafe: 600, redline: 800, maxRpm: 1000 },
      { id: 2, label: 'Shuttle C', rpm: 260, minSafe: 460, maxSafe: 660, redline: 840, maxRpm: 1000 }
    ],
    flywheels: [
      { id: 0, size: 38, coupledTo: [{ targetIndex: 1, ratio: 0.35 }], overloadThreshold: 800 },
      { id: 1, size: 34, coupledTo: [{ targetIndex: 2, ratio: 0.35 }], overloadThreshold: 780 },
      { id: 2, size: 32, coupledTo: [{ targetIndex: 0, ratio: 0.3 }], overloadThreshold: 820 }
    ],
    switches: [
      { id: 's3-a-up', label: 'A +', type: 'increase', targetIndex: 0, power: 105 },
      { id: 's3-a-dn', label: 'A -', type: 'decrease', targetIndex: 0, power: 105 },
      { id: 's3-b-up', label: 'B +', type: 'increase', targetIndex: 1, power: 105 },
      { id: 's3-b-dn', label: 'B -', type: 'decrease', targetIndex: 1, power: 105 },
      { id: 's3-c-up', label: 'C +', type: 'increase', targetIndex: 2, power: 105 },
      { id: 's3-c-dn', label: 'C -', type: 'decrease', targetIndex: 2, power: 105 },
      { id: 's3-stab', label: 'STAB', type: 'stabilize', targetIndex: 1, power: 120 },
      { id: 's3-brk', label: 'BRAKE', type: 'brake', targetIndex: 0, power: 190 }
    ]
  }
];

export function getLevelConfig(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
