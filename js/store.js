// Local-first state persistence (progress, attempts, vocab SRS, custom user assets, BYOK AI settings)

const STORAGE_KEY = 'hq_ielts_state_v1';

const DEFAULT_STATE = {
  theme: 'light',
  lang: 'vi',
  defaultPracticeMode: null, // 'exam' | 'practice' | null (ask)
  attempts: [],              // { id, skill, itemId, title, score, total, band, date, details }
  completedIds: {},          // { [itemId]: { date, band, score } }
  vocabMastered: {},         // { [wordLower]: true }
  vocabNotebook: [],         // custom saved/added vocab objects
  customAssets: {
    speakingPart1: [],
    speakingPart2: [],
    reading: [],
    listening: [],
    writingTask1: [],
    writingTask2: [],
  },
  aiConfig: {
    provider: 'gemini',      // 'gemini' | 'openai'
    apiKey: '',
    model: 'gemini-2.0-flash'
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      customAssets: {
        ...structuredClone(DEFAULT_STATE.customAssets),
        ...(parsed.customAssets || {}),
      },
      aiConfig: {
        ...structuredClone(DEFAULT_STATE.aiConfig),
        ...(parsed.aiConfig || {}),
      }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not persist localStorage:', err);
  }
  listeners.forEach((fn) => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState() {
  return state;
}

export function setTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  persist();
}

export function toggleTheme() {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
}

export function setDefaultPracticeMode(mode) {
  state.defaultPracticeMode = mode;
  persist();
}

export function recordAttempt({ skill, itemId, title, score = null, total = null, band = null, details = {} }) {
  const entry = {
    id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    skill,
    itemId,
    title,
    score,
    total,
    band,
    date: new Date().toISOString(),
    details
  };
  state.attempts.unshift(entry);
  if (state.attempts.length > 200) state.attempts.length = 200;
  state.completedIds[itemId] = { date: entry.date, band, score, total };
  persist();
  return entry;
}

export function isCompleted(itemId) {
  return Boolean(state.completedIds[itemId]);
}

export function getCompletion(itemId) {
  return state.completedIds[itemId] || null;
}

export function markVocabMastered(word, mastered = true) {
  const key = String(word).trim().toLowerCase();
  if (mastered) {
    state.vocabMastered[key] = true;
  } else {
    delete state.vocabMastered[key];
  }
  persist();
}

export function isVocabMastered(word) {
  return Boolean(state.vocabMastered[String(word).trim().toLowerCase()]);
}

export function addNotebookWord(entry) {
  const key = entry.word.trim().toLowerCase();
  const exists = state.vocabNotebook.some((w) => w.word.toLowerCase() === key);
  if (!exists) {
    state.vocabNotebook.unshift({ ...entry, addedAt: new Date().toISOString() });
    persist();
    return true;
  }
  return false;
}

export function removeNotebookWord(word) {
  const key = word.trim().toLowerCase();
  state.vocabNotebook = state.vocabNotebook.filter((w) => w.word.toLowerCase() !== key);
  persist();
}

export function saveCustomAsset(bucket, obj) {
  if (!state.customAssets[bucket]) state.customAssets[bucket] = [];
  const idx = state.customAssets[bucket].findIndex((x) => x.id === obj.id);
  if (idx >= 0) state.customAssets[bucket][idx] = obj;
  else state.customAssets[bucket].unshift(obj);
  persist();
}

export function deleteCustomAsset(bucket, id) {
  if (!state.customAssets[bucket]) return;
  state.customAssets[bucket] = state.customAssets[bucket].filter((x) => x.id !== id);
  persist();
}

export function updateAiConfig(partial) {
  state.aiConfig = { ...state.aiConfig, ...partial };
  persist();
}

export function exportFullBackup() {
  return JSON.stringify(state, null, 2);
}

export function importFullBackup(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (typeof parsed !== 'object' || !parsed) throw new Error('Invalid JSON');
  state = {
    ...structuredClone(DEFAULT_STATE),
    ...parsed,
    customAssets: { ...structuredClone(DEFAULT_STATE.customAssets), ...(parsed.customAssets || {}) },
    aiConfig: { ...structuredClone(DEFAULT_STATE.aiConfig), ...(parsed.aiConfig || {}) },
  };
  document.documentElement.setAttribute('data-theme', state.theme);
  persist();
}

export function resetAllProgress() {
  state.attempts = [];
  state.completedIds = {};
  state.vocabMastered = {};
  persist();
}
