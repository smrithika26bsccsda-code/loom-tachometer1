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
    description: 'Manage three shafts while periodic EMP pulses lock your most recently used switch.',
    cycleDuration: 12,
    cyclesRequired: 2,
    minStability: 0,
    driftRate: 15,
    empInterval: 14,
    empDuration: 4.5,
    threads: [
      { x1: 0.08, y1: 0.45, x2: 0.92, y2: 0.45, speed: 0.2, amplitude: 0.06 }
    ],
    tachometers: [
      { id: 0, label: 'Main Loom', rpm: 240, minSafe: 440, maxSafe: 640, redline: 820, maxRpm: 1000 },
      { id: 1, label: 'Warp Drive', rpm: 220, minSafe: 380, maxSafe: 580, redline: 790, maxRpm: 1000 },
      { id: 2, label: 'Shuttle', rpm: 260, minSafe: 400, maxSafe: 620, redline: 810, maxRpm: 1000 }
    ],
    flywheels: [
      { id: 0, size: 38, coupledTo: [{ targetIndex: 1, ratio: 0.35 }], overloadThreshold: 800 },
      { id: 1, size: 34, coupledTo: [{ targetIndex: 2, ratio: 0.35 }], overloadThreshold: 770 },
      { id: 2, size: 30, coupledTo: [{ targetIndex: 0, ratio: 0.25 }], overloadThreshold: 790 }
    ],
    switches: [
      { id: 's3-0-up', label: '1 +', type: 'increase', targetIndex: 0, power: 95 },
      { id: 's3-0-dn', label: '1 -', type: 'decrease', targetIndex: 0, power: 95 },
      { id: 's3-1-up', label: '2 +', type: 'increase', targetIndex: 1, power: 95 },
      { id: 's3-1-dn', label: '2 -', type: 'decrease', targetIndex: 1, power: 95 },
      { id: 's3-2-up', label: '3 +', type: 'increase', targetIndex: 2, power: 95 },
      { id: 's3-2-dn', label: '3 -', type: 'decrease', targetIndex: 2, power: 95 },
      { id: 's3-stab', label: 'STAB', type: 'stabilize', targetIndex: 0, power: 100 }
    ]
  },
  {
    id: 4,
    name: 'Tangled Warp',
    difficulty: 'Medium-Hard',
    description: 'Balance four shafts, dodge crossing warp threads, and keep stability above 30%.',
    cycleDuration: 14,
    cyclesRequired: 2,
    minStability: 30,
    driftRate: 18,
    empInterval: 11,
    empDuration: 4.0,
    threads: [
      { x1: 0.05, y1: 0.38, x2: 0.95, y2: 0.52, speed: 0.24, amplitude: 0.08, phase: 0 },
      { x1: 0.05, y1: 0.58, x2: 0.95, y2: 0.36, speed: 0.22, amplitude: 0.07, phase: 1.5 },
      { x1: 0.5, y1: 0.2, x2: 0.5, y2: 0.78, speed: 0.19, amplitude: 0.09, vertical: true, phase: 0.7 }
    ],
    tachometers: [
      { id: 0, label: 'Main Loom', rpm: 240, minSafe: 450, maxSafe: 630, redline: 820, maxRpm: 1000 },
      { id: 1, label: 'Warp A', rpm: 210, minSafe: 390, maxSafe: 570, redline: 790, maxRpm: 1000 },
      { id: 2, label: 'Warp B', rpm: 250, minSafe: 410, maxSafe: 590, redline: 800, maxRpm: 1000 },
      { id: 3, label: 'Shuttle', rpm: 230, minSafe: 370, maxSafe: 550, redline: 780, maxRpm: 1000 }
    ],
    flywheels: [
      { id: 0, size: 36, coupledTo: [{ targetIndex: 1, ratio: 0.35 }], overloadThreshold: 800 },
      { id: 1, size: 32, coupledTo: [{ targetIndex: 2, ratio: 0.35 }], overloadThreshold: 770 },
      { id: 2, size: 32, coupledTo: [{ targetIndex: 3, ratio: 0.35 }], overloadThreshold: 780 },
      { id: 3, size: 28, coupledTo: [{ targetIndex: 0, ratio: 0.25 }], overloadThreshold: 760 }
    ],
    switches: [
      { id: 's4-0-up', label: '1 +', type: 'increase', targetIndex: 0, power: 90 },
      { id: 's4-0-dn', label: '1 -', type: 'decrease', targetIndex: 0, power: 90 },
      { id: 's4-1-up', label: '2 +', type: 'increase', targetIndex: 1, power: 90 },
      { id: 's4-1-dn', label: '2 -', type: 'decrease', targetIndex: 1, power: 90 },
      { id: 's4-2-up', label: '3 +', type: 'increase', targetIndex: 2, power: 90 },
      { id: 's4-2-dn', label: '3 -', type: 'decrease', targetIndex: 2, power: 90 },
      { id: 's4-3-up', label: '4 +', type: 'increase', targetIndex: 3, power: 90 },
      { id: 's4-3-dn', label: '4 -', type: 'decrease', targetIndex: 3, power: 90 }
    ]
  }
];

export function getLevelConfig(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
