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
  }
];

export function getLevelConfig(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
