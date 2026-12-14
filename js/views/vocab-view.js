// Vocabulary Vault ("Kho từ vựng"): Searchable Library + My Notebook + Add Word + Flashcard SRS

import { t, getLang } from '../i18n.js';
import { getState, markVocabMastered, isVocabMastered, addNotebookWord, removeNotebookWord } from '../store.js';
import { speakText } from '../utils/tts.js';
import { escapeHtml, showToast } from '../components/modal.js';

let activeTab = 'library'; // 'library' | 'notebook' | 'flashcards' | 'add'
let searchTerm = '';
let topicFilter = 'ALL';
let fcIdx = 0;
let fcFlipped = false;

export function renderVocabView(container, allWords, onRefreshVocab) {
  const lang = getLang();
  const { vocabNotebook } = getState();
  const topics = [...new Set(allWords.map((w) => w.topic))];
  const masteredCount = allWords.filter((w) => isVocabMastered(w.word)).length;

  const filtered = allWords.filter((w) => {
    if (activeTab === 'notebook' && !w.isCustom) return false;
    if (topicFilter !== 'ALL' && w.topic !== topicFilter) return false;
    if (searchTerm && !`${w.word} ${w.meaningVi} ${w.meaningEn}`.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const reviewDeck = allWords.filter((w) => !isVocabMastered(w.word));
  const activeDeck = reviewDeck.length ? reviewDeck : allWords;
  const fcWord = activeDeck[fcIdx % Math.max(1, activeDeck.length)];

  container.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
      <div>
        <h1 style="margin:0 0 4px;font-size:24px;font-weight:800;">${t('navVocab')}</h1>
        <p style="margin:0;color:var(--text-secondary);font-size:14px;">
          ${lang === 'vi'
            ? `Đã thuộc ${masteredCount} / ${allWords.length} từ vựng học thuật Band 7.0–8.5.`
            : `Mastered ${masteredCount} / ${allWords.length} Band 7.0–8.5 academic IELTS words.`}
        </p>
      </div>

      <div class="segmented">
        <button class="segmented-btn ${activeTab === 'library' ? 'active' : ''}" data-vtab="library">${lang === 'vi' ? 'Thư viện' : 'Library'} (${allWords.length})</button>
        <button class="segmented-btn ${activeTab === 'notebook' ? 'active' : ''}" data-vtab="notebook">${lang === 'vi' ? 'Sổ của tôi' : 'My Notebook'} (${vocabNotebook.length})</button>
        <button class="segmented-btn ${activeTab === 'flashcards' ? 'active' : ''}" data-vtab="flashcards">${lang === 'vi' ? 'Ôn Flashcard' : 'Flashcards'}</button>
        <button class="segmented-btn ${activeTab === 'add' ? 'active' : ''}" data-vtab="add">+ ${lang === 'vi' ? 'Tự thêm từ' : 'Add Word'}</button>
      </div>
    </div>

    ${(activeTab === 'library' || activeTab === 'notebook') ? `
      <div class="toolbar-row">
        <div class="input-search-wrap" style="flex:1;max-width:340px;">
          <span class="material-symbols-rounded">search</span>
          <input type="text" class="input-field" id="vc-search" value="${escapeHtml(searchTerm)}" placeholder="${lang === 'vi' ? 'Tìm từ tiếng Anh hoặc nghĩa…' : 'Search word or meaning…'}" />
        </div>
        <select class="select-field" id="vc-topic">
          <option value="ALL">${t('allTopics')}</option>
          ${topics.map((tp) => `<option value="${escapeHtml(tp)}" ${topicFilter === tp ? 'selected' : ''}>${escapeHtml(tp)}</option>`).join('')}
        </select>
      </div>

      <div class="cards-grid-3">
        ${filtered.length ? filtered.map((w) => {
          const mastered = isVocabMastered(w.word);
          return `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <div>
                    <strong style="font-size:17px;">${escapeHtml(w.word)}</strong>
                    <span class="vocab-bar-ipa">${escapeHtml(w.ipa || '')}</span>
                  </div>
                  <button class="btn btn-xs" data-speak="${escapeHtml(w.word)}" title="${t('listen')}">
                    <span class="material-symbols-rounded" style="font-size:16px;">volume_up</span>
                  </button>
                </div>
                <div style="display:flex;gap:6px;margin:6px 0 8px;">
                  <span class="badge">${escapeHtml(w.pos || '')}</span>
                  <span class="badge badge-accent">${escapeHtml(w.level || 'Band 7.5+')}</span>
                </div>
                <p style="margin:0 0 4px;font-weight:700;color:var(--brand);font-size:14px;">${escapeHtml(w.meaningVi || '')}</p>
                <p style="margin:0 0 6px;font-size:13px;color:var(--text-secondary);">${escapeHtml(w.meaningEn || '')}</p>
                ${w.example ? `<p style="margin:0;font-size:12.5px;font-style:italic;color:var(--text-muted);">“${escapeHtml(w.example)}”</p>` : ''}
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
                <button class="btn btn-xs ${mastered ? 'btn-success' : ''}" data-toggle-master="${escapeHtml(w.word)}">
                  <span class="material-symbols-rounded" style="font-size:15px;">${mastered ? 'check_circle' : 'radio_button_unchecked'}</span>
                  ${mastered ? t('remembered') : t('notRemembered')}
                </button>
                ${w.isCustom ? `
                  <button class="btn btn-xs" data-del-word="${escapeHtml(w.word)}" title="Delete">
                    <span class="material-symbols-rounded" style="font-size:15px;color:var(--danger);">delete</span>
                  </button>
                ` : `<span style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(lang === 'vi' ? (w.topicVi || w.topic) : w.topic)}</span>`}
              </div>
            </div>
          `;
        }).join('') : `<div class="empty-state" style="grid-column:1/-1;">${lang === 'vi' ? 'Chưa có từ nào trong mục này.' : 'No words found here yet.'}</div>`}
      </div>
    ` : activeTab === 'flashcards' && fcWord ? `
      <div class="card" style="max-width:600px;margin:18px auto;padding:34px 28px;text-align:center;">
        <span class="badge badge-accent" style="margin-bottom:14px;">${escapeHtml(fcWord.topic)} · ${reviewDeck.length} ${lang === 'vi' ? 'từ cần ôn' : 'to review'}</span>
        <h2 style="font-size:34px;margin:8px 0 4px;">${escapeHtml(fcWord.word)}</h2>
        <div class="vocab-bar-ipa" style="font-size:15px;margin-bottom:14px;">${escapeHtml(fcWord.ipa || '')} · ${escapeHtml(fcWord.pos || '')}</div>

        <button class="btn btn-sm" id="fc-speak">
          <span class="material-symbols-rounded" style="font-size:18px;">volume_up</span>
          ${t('listen')}
        </button>

        <div style="margin:22px 0;min-height:92px;padding:16px;border-radius:12px;background:var(--bg-canvas);border:1.5px solid var(--border);cursor:pointer;" id="fc-flip-box">
          ${fcFlipped ? `
            <p style="margin:0 0 6px;font-size:17px;font-weight:800;color:var(--brand);">${escapeHtml(fcWord.meaningVi || '')}</p>
            <p style="margin:0 0 8px;color:var(--text-secondary);">${escapeHtml(fcWord.meaningEn || '')}</p>
            <p style="margin:0;font-size:13.5px;font-style:italic;color:var(--text-muted);">“${escapeHtml(fcWord.example || '')}”</p>
          ` : `
            <p style="margin:22px 0;color:var(--text-muted);font-weight:700;">
              ${lang === 'vi' ? '👆 Bấm vào đây để lật xem nghĩa & ví dụ' : '👆 Click here to flip & reveal meaning'}
            </p>
          `}
        </div>

        <div style="display:flex;justify-content:center;gap:12px;">
          <button class="btn" id="fc-again">
            <span class="material-symbols-rounded" style="font-size:18px;">replay</span>
            ${t('notRemembered')}
          </button>
          <button class="btn btn-success" id="fc-know">
            <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>
            ${t('remembered')}
          </button>
        </div>
      </div>
    ` : `
      <form class="card" id="vc-add-form" style="max-width:580px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;">${lang === 'vi' ? 'Thêm từ vựng vào Sổ của tôi' : 'Add Custom Word to Notebook'}</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div>
            <label style="font-size:13px;font-weight:700;">Word *</label>
            <input class="input-field" name="word" required placeholder="e.g. ubiquitous" />
          </div>
          <div>
            <label style="font-size:13px;font-weight:700;">IPA</label>
            <input class="input-field" name="ipa" placeholder="/juːˈbɪk.wɪ.təs/" />
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div>
            <label style="font-size:13px;font-weight:700;">Part of Speech</label>
            <input class="input-field" name="pos" placeholder="adj." />
          </div>
          <div>
            <label style="font-size:13px;font-weight:700;">Topic</label>
            <input class="input-field" name="topic" placeholder="Technology" />
          </div>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Vietnamese Meaning *</label>
          <input class="input-field" name="meaningVi" required placeholder="phổ biến khắp mọi nơi" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">English Definition</label>
          <input class="input-field" name="meaningEn" placeholder="present, appearing, or found everywhere" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Example Sentence</label>
          <textarea class="textarea-field" name="example" rows="2" placeholder="Smartphones have become ubiquitous in modern classrooms."></textarea>
        </div>
        <button class="btn btn-primary" type="submit" style="align-self:flex-start;">
          <span class="material-symbols-rounded" style="font-size:18px;">add</span>
          ${lang === 'vi' ? 'Lưu vào sổ từ vựng' : 'Save Word'}
        </button>
      </form>
    `}
  `;

  container.querySelectorAll('[data-vtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.vtab;
      renderVocabView(container, allWords, onRefreshVocab);
    });
  });

  container.querySelector('#vc-search')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderVocabView(container, allWords, onRefreshVocab);
  });
  container.querySelector('#vc-topic')?.addEventListener('change', (e) => {
    topicFilter = e.target.value;
    renderVocabView(container, allWords, onRefreshVocab);
  });

  container.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => speakText(btn.dataset.speak));
  });
  container.querySelectorAll('[data-toggle-master]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const w = btn.dataset.toggleMaster;
      markVocabMastered(w, !isVocabMastered(w));
      onRefreshVocab?.();
    });
  });
  container.querySelectorAll('[data-del-word]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeNotebookWord(btn.dataset.delWord);
      onRefreshVocab?.();
    });
  });

  // Flashcards
  container.querySelector('#fc-speak')?.addEventListener('click', () => speakText(fcWord.word));
  container.querySelector('#fc-flip-box')?.addEventListener('click', () => {
    fcFlipped = !fcFlipped;
    renderVocabView(container, allWords, onRefreshVocab);
  });
  container.querySelector('#fc-again')?.addEventListener('click', () => {
    markVocabMastered(fcWord.word, false);
    fcIdx++;
    fcFlipped = false;
    onRefreshVocab?.();
  });
  container.querySelector('#fc-know')?.addEventListener('click', () => {
    markVocabMastered(fcWord.word, true);
    showToast(`✓ ${fcWord.word}`, 'success', 1600);
    fcFlipped = false;
    onRefreshVocab?.();
  });

  // Add Word form
  container.querySelector('#vc-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const added = addNotebookWord({
      word: String(fd.get('word')).trim(),
      ipa: String(fd.get('ipa') || '').trim(),
      pos: String(fd.get('pos') || '').trim(),
      topic: String(fd.get('topic') || 'My Notebook').trim(),
      meaningVi: String(fd.get('meaningVi')).trim(),
      meaningEn: String(fd.get('meaningEn') || '').trim(),
      example: String(fd.get('example') || '').trim(),
    });
    if (added) {
      showToast(lang === 'vi' ? 'Đã thêm từ mới vào sổ của bạn!' : 'Word saved to your notebook!', 'success');
      activeTab = 'notebook';
      onRefreshVocab?.();
    } else {
      showToast(lang === 'vi' ? 'Từ này đã có trong sổ.' : 'Word already exists.', 'warning');
    }
  });
}
