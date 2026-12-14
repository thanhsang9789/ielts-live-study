// Bottom Floating Butter-Yellow Vocabulary Bar + Expandable Flashcard Drawer

import { t, getLang } from '../i18n.js';
import { markVocabMastered, isVocabMastered } from '../store.js';
import { speakText } from '../utils/tts.js';
import { escapeHtml, showToast } from './modal.js';

let allWords = [];
let currentIdx = 0;
let drawerOpen = false;
let meaningVisible = false;

export function initVocabBar(words) {
  allWords = words || [];
  // Prefer starting on an unmastered word; default to "smoothie" or first unmastered
  const unmasteredIdx = allWords.findIndex((w) => !isVocabMastered(w.word));
  currentIdx = unmasteredIdx >= 0 ? unmasteredIdx : 0;
  renderVocabBar();
}

function pickNextWord() {
  if (!allWords.length) return;
  const unmastered = allWords
    .map((w, i) => ({ w, i }))
    .filter(({ w, i }) => !isVocabMastered(w.word) && i !== currentIdx);
  if (unmastered.length) {
    const pick = unmastered[Math.floor(Math.random() * unmastered.length)];
    currentIdx = pick.i;
  } else {
    currentIdx = (currentIdx + 1) % allWords.length;
  }
  meaningVisible = false;
  renderVocabBar();
}

export function renderVocabBar() {
  const wrap = document.getElementById('vocab-bar');
  if (!wrap || !allWords.length) return;

  const item = allWords[currentIdx] || allWords[0];
  const lang = getLang();
  const remaining = allWords.filter((w) => !isVocabMastered(w.word)).length;

  wrap.innerHTML = `
    ${drawerOpen ? `
      <div class="vocab-drawer">
        <div style="flex:1;min-width:260px;">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong style="font-size:20px;">${escapeHtml(item.word)}</strong>
            <span class="vocab-bar-ipa">${escapeHtml(item.ipa || '')}</span>
            <span class="badge">${escapeHtml(item.pos || '')}</span>
            <span class="badge badge-accent">${escapeHtml(lang === 'vi' ? (item.topicVi || item.topic) : item.topic)}</span>
            <button class="btn btn-xs" id="vb-speak-btn" title="${t('listen')}">
              <span class="material-symbols-rounded" style="font-size:16px;">volume_up</span>
            </button>
          </div>

          ${meaningVisible ? `
            <p style="margin:10px 0 4px;font-weight:700;color:var(--brand);">${escapeHtml(item.meaningVi || '')}</p>
            <p style="margin:0 0 6px;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(item.meaningEn || '')}</p>
            ${item.example ? `<p style="margin:0;font-size:13px;font-style:italic;color:var(--text-muted);">“${escapeHtml(item.example)}”</p>` : ''}
          ` : `
            <p style="margin:10px 0 0;font-size:13.5px;color:var(--text-muted);">
              ${lang === 'vi' ? 'Thử nhớ nghĩa trước khi bấm "Xem nghĩa" để tăng trí nhớ chủ động.' : 'Try recalling the meaning before revealing it for stronger active retention.'}
            </p>
          `}
        </div>

        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${!meaningVisible ? `
            <button class="btn btn-sm" id="vb-reveal-btn">
              <span class="material-symbols-rounded" style="font-size:17px;">visibility</span>
              ${t('showMeaning')}
            </button>
          ` : ''}
          <button class="btn btn-sm" id="vb-again-btn">
            <span class="material-symbols-rounded" style="font-size:17px;">replay</span>
            ${t('notRemembered')}
          </button>
          <button class="btn btn-success btn-sm" id="vb-master-btn">
            <span class="material-symbols-rounded" style="font-size:17px;">check</span>
            ${t('remembered')}
          </button>
          <button class="icon-square-btn" id="vb-close-drawer" aria-label="Close drawer">
            <span class="material-symbols-rounded">expand_more</span>
          </button>
        </div>
      </div>
    ` : ''}

    <div class="vocab-bar" id="vocab-bar-trigger">
      <div class="vocab-bar-left">
        <span class="material-symbols-rounded" style="color:var(--brand);font-size:21px;">style</span>
        <div style="min-width:0;">
          <div>
            <span class="vocab-bar-word">${escapeHtml(item.word)}</span>
            <span class="vocab-bar-ipa">${escapeHtml(item.ipa || '')}</span>
          </div>
          <div class="vocab-bar-sub">
            ${t('vocabBarSuggested')} · ${remaining}/${allWords.length} ${t('vocabBarWords')} · ${t('vocabBarClick')}
          </div>
        </div>
      </div>

      <div class="vocab-bar-actions">
        <button class="icon-square-btn" id="vb-refresh-btn" title="Next word" style="border-color:#d97706;color:#b45309;background:var(--bg-surface);">
          <span class="material-symbols-rounded" style="font-size:19px;">refresh</span>
        </button>
        <button class="btn btn-success btn-sm" id="vb-quick-check" title="${t('remembered')}" style="padding:7px 11px;">
          <span class="material-symbols-rounded" style="font-size:19px;">check</span>
        </button>
      </div>
    </div>
  `;

  wrap.querySelector('#vocab-bar-trigger')?.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    drawerOpen = !drawerOpen;
    renderVocabBar();
  });

  wrap.querySelector('#vb-refresh-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    pickNextWord();
  });

  wrap.querySelector('#vb-quick-check')?.addEventListener('click', (e) => {
    e.stopPropagation();
    markVocabMastered(item.word, true);
    showToast(`✓ ${item.word} — ${t('remembered')}`, 'success', 2000);
    pickNextWord();
  });

  wrap.querySelector('#vb-speak-btn')?.addEventListener('click', () => {
    speakText(item.word);
  });

  wrap.querySelector('#vb-reveal-btn')?.addEventListener('click', () => {
    meaningVisible = true;
    renderVocabBar();
  });

  wrap.querySelector('#vb-again-btn')?.addEventListener('click', () => {
    markVocabMastered(item.word, false);
    pickNextWord();
  });

  wrap.querySelector('#vb-master-btn')?.addEventListener('click', () => {
    markVocabMastered(item.word, true);
    showToast(`✓ ${item.word} — ${t('remembered')}`, 'success', 2000);
    pickNextWord();
  });

  wrap.querySelector('#vb-close-drawer')?.addEventListener('click', () => {
    drawerOpen = false;
    renderVocabBar();
  });
}
