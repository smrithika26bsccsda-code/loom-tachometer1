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
  }
];

export function getLevelConfig(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
