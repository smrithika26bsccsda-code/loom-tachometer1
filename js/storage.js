const STORAGE_KEY = 'loom_tachometer_save_v1';

const DEFAULT_SAVE = {
  unlockedLevel: 1,
  completedLevels: [],
  bestScores: {},
  stars: {},
  muted: false
};

export function loadSaveData() {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_SAVE };
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw);
    return {
      unlockedLevel: Number(parsed.unlockedLevel) || 1,
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
      muted: Boolean(parsed.muted)
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function saveProgress(data) {
  try {
    if (typeof localStorage === 'undefined') return false;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function recordLevelCompletion(levelId, score, stars) {
  const data = loadSaveData();
  if (!data.completedLevels.includes(levelId)) {
    data.completedLevels.push(levelId);
  }
  if (levelId >= data.unlockedLevel && levelId < 6) {
    data.unlockedLevel = levelId + 1;
  }
  data.bestScores[levelId] = Math.max(data.bestScores[levelId] || 0, Math.round(score));
  data.stars[levelId] = Math.max(data.stars[levelId] || 0, stars);
  saveProgress(data);
  return data;
}

export function resetSaveData() {
  const fresh = { ...DEFAULT_SAVE };
  saveProgress(fresh);
  return fresh;
}
