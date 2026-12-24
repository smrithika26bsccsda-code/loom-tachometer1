# LOOM TACHOMETER

A 2D mechanical simulation, puzzle, and time-management browser game set inside an industrial tapestry weaving factory.

## Features

- **6 Progressive Levels:**
  1. *The First Rotation* (1 shaft, basic speed regulation)
  2. *Connected Flywheels* (2 coupled shafts, moving warp thread)
  3. *EMP Interference* (3 shafts, periodic EMP switch lockouts)
  4. *Tangled Warp* (4 shafts, crossing warp threads, >= 30% stability)
  5. *Industrial Overload* (5 shafts, 3 production cycles, >= 40% stability)
  6. *The Master Loom* (6 shafts, full factory challenge, >= 50% stability)
- **Interactive Tachometers:** Real-time RPM needles with safe (green), warning (yellow), and redline (red) zones.
- **Coupled Flywheels:** Adjusting one shaft transfers rotational energy to connected shafts.
- **EMP Interference:** Periodic pulses lock your most recently used switch.
- **Warp Thread Obstacles:** Moving and crossing threads that tangle flywheels on collision.
- **Web Audio & LocalStorage:** Synthesized sound effects and persistent progress/star saves.

## Controls

- **Mouse / Touch:** Click or tap mechanical switches on the control panel.
- **Spacebar:** Emergency brake across all shafts.
- **P / Escape:** Pause or resume.
- **R:** Restart current level.

## Setup

Serve the project directory with any static HTTP server (or open `index.html` via a local dev server for ES modules):

```bash
npx serve .
```
