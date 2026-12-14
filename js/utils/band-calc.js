// Official Academic IELTS Band Score Conversion & Overall Rounding

const READING_ACADEMIC_BANDS = [
  [39, 9.0], [37, 8.5], [35, 8.0], [33, 7.5], [30, 7.0],
  [27, 6.5], [23, 6.0], [19, 5.5], [15, 5.0], [13, 4.5],
  [10, 4.0], [8, 3.5], [6, 3.0], [4, 2.5], [0, 2.0]
];

const LISTENING_BANDS = [
  [39, 9.0], [37, 8.5], [35, 8.0], [32, 7.5], [30, 7.0],
  [26, 6.5], [23, 6.0], [18, 5.5], [16, 5.0], [13, 4.5],
  [10, 4.0], [8, 3.5], [6, 3.0], [4, 2.5], [0, 2.0]
];

export function rawToBand(correct, total, skill = 'reading') {
  if (!total || total <= 0) return 0;
  const scaled40 = Math.round((correct / total) * 40);
  const table = skill === 'listening' ? LISTENING_BANDS : READING_ACADEMIC_BANDS;
  for (const [minRaw, band] of table) {
    if (scaled40 >= minRaw) return band;
  }
  return 2.0;
}

export function roundIeltsBand(avg) {
  const frac = avg - Math.floor(avg);
  if (frac < 0.25) return Math.floor(avg);
  if (frac < 0.75) return Math.floor(avg) + 0.5;
  return Math.ceil(avg);
}

export function normalizeAnswer(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'()]/g, '')
    .replace(/\s+/g, ' ');
}

export function checkAnswerMatch(userAnswer, accepted) {
  const normUser = normalizeAnswer(userAnswer);
  if (!normUser) return false;
  const list = Array.isArray(accepted) ? accepted : [accepted];
  return list.some((opt) => normalizeAnswer(opt) === normUser);
}
