// Content Loader with in-memory JSON caching + merging user custom tests from localStorage

import { getState } from '../store.js';

let manifestCache = null;
const fileCache = new Map();

export async function loadManifest(force = false) {
  if (manifestCache && !force) return manifestCache;
  const res = await fetch(`./content/manifest.json?v=${Date.now()}`);
  if (!res.ok) throw new Error(`Failed to load content/manifest.json (${res.status})`);
  manifestCache = await res.json();
  return manifestCache;
}

export async function loadJson(relPath) {
  const key = relPath.startsWith('./') ? relPath : `./${relPath}`;
  if (fileCache.has(key)) return fileCache.get(key);
  const res = await fetch(key);
  if (!res.ok) throw new Error(`Failed to load ${key} (${res.status})`);
  const data = await res.json();
  fileCache.set(key, data);
  return data;
}

export function getMergedCounts(manifest) {
  const custom = getState().customAssets;
  return {
    reading: manifest.counts.reading + custom.reading.length,
    listening: manifest.counts.listening + custom.listening.length,
    writing: manifest.counts.writing + custom.writingTask1.length + custom.writingTask2.length,
    speaking: manifest.counts.speaking + custom.speakingPart1.length + custom.speakingPart2.length,
    dictation: manifest.counts.dictation,
    vocabWords: manifest.counts.vocabWords + getState().vocabNotebook.length,
  };
}

export async function loadAllVocabWords(manifest) {
  const packs = await Promise.all(manifest.vocab.map((p) => loadJson(p.file)));
  const words = [];
  for (const pack of packs) {
    for (const w of pack.words || []) {
      words.push({ ...w, topic: pack.topic, topicVi: pack.topicVi, level: pack.level });
    }
  }
  const customWords = getState().vocabNotebook.map((w) => ({
    ...w,
    topic: w.topic || 'My Notebook',
    topicVi: w.topicVi || 'Sổ của tôi',
    level: w.level || 'Custom',
    isCustom: true,
  }));
  return [...customWords, ...words];
}
