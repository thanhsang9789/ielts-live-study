// Sentence-by-Sentence Listening Dictation Trainer with Word-Level Diff Checker

import { getLang } from '../i18n.js';
import { recordAttempt, isCompleted } from '../store.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml, showToast } from '../components/modal.js';

function cleanWord(w) {
  return w.toLowerCase().replace(/[^a-z0-9'-]/g, '');
}

function diffSentence(userInput, targetText) {
  const targetWords = targetText.trim().split(/\s+/);
  const userWords = userInput.trim() ? userInput.trim().split(/\s+/) : [];
  let correct = 0;
  const htmlParts = [];

  for (let i = 0; i < targetWords.length; i++) {
    const tWord = targetWords[i];
    const uWord = userWords[i] || '';
    if (cleanWord(uWord) && cleanWord(uWord) === cleanWord(tWord)) {
      correct++;
      htmlParts.push(`<span class="diff-correct">${escapeHtml(tWord)}</span>`);
    } else if (uWord) {
      htmlParts.push(`<span class="diff-wrong">${escapeHtml(uWord)}</span> <span class="diff-missing">${escapeHtml(tWord)}</span>`);
    } else {
      htmlParts.push(`<span class="diff-missing">${escapeHtml(tWord)}</span>`);
    }
  }
  const accuracy = targetWords.length ? Math.round((correct / targetWords.length) * 100) : 0;
  return { html: htmlParts.join(' '), accuracy };
}

export function renderDictationView(container, manifest, onRefresh) {
  const lang = getLang();
  const sets = manifest.dictation || [];

  container.innerHTML = `
    <div style="margin-bottom:18px;">
      <h1 style="margin:0 0 6px;font-size:24px;font-weight:800;">Listening Dictation</h1>
      <p style="margin:0;color:var(--text-secondary);">
        ${lang === 'vi'
          ? 'Nghe chép chính tả từng câu từ bộ audio giọng Anh – Úc, kiểm tra lỗi chính tả chi tiết từng từ.'
          : 'Sentence-by-sentence listening dictation with authentic British & Australian audio and instant word-level diff checking.'}
      </p>
    </div>

    <div class="cards-grid-3">
      ${sets.map((s) => {
        const done = isCompleted(s.id);
        return `
          <div class="card test-card">
            <div>
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;">
                <span class="badge badge-accent">${escapeHtml(s.accent || 'English')}</span>
                ${done ? `<span class="badge badge-done">${lang === 'vi' ? 'Đã luyện' : 'Practiced'}</span>` : `<span class="badge">${s.sentenceCount} ${lang === 'vi' ? 'câu' : 'sentences'}</span>`}
              </div>
              <h3 class="test-card-title">${escapeHtml(s.title)}</h3>
              <p class="test-card-desc">${escapeHtml(s.set)} · ${s.sentenceCount} ${lang === 'vi' ? 'câu hội thoại/bài giảng' : 'synced lines'}</p>
            </div>
            <div class="test-card-footer">
              <span class="badge"><span class="material-symbols-rounded" style="font-size:15px;">graphic_eq</span> MP3</span>
              <button class="btn btn-primary btn-sm" data-dict-file="${escapeHtml(s.file)}">
                <span class="material-symbols-rounded" style="font-size:17px;">headphones</span>
                ${lang === 'vi' ? 'Luyện chép' : 'Start Dictation'}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-dict-file]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const data = await loadJson(btn.dataset.dictFile);
      openDictationRunner(data, onRefresh);
    });
  });
}

function openDictationRunner(data, onRefresh) {
  const overlay = document.getElementById('runner-overlay');
  const lang = getLang();
  overlay.hidden = false;
  overlay.className = 'runner-overlay';

  const sentences = data.sentences || [];
  let idx = 0;
  let speed = 1.0;
  let userTexts = sentences.map(() => '');
  let checkedResults = {};
  let revealed = {};

  const audio = new Audio(data.audio);
  audio.preload = 'auto';

  let stopBoundaryHandler = null;

  function playCurrentSlice() {
    const s = sentences[idx];
    if (!s) return;
    audio.pause();
    if (stopBoundaryHandler) audio.removeEventListener('timeupdate', stopBoundaryHandler);
    audio.playbackRate = speed;
    audio.currentTime = Math.max(0, s.start - 0.1);
    stopBoundaryHandler = () => {
      if (audio.currentTime >= s.end + 0.15) {
        audio.pause();
        audio.removeEventListener('timeupdate', stopBoundaryHandler);
      }
    };
    audio.addEventListener('timeupdate', stopBoundaryHandler);
    audio.play().catch((err) => showToast('Audio error: ' + err.message, 'danger'));
  }

  const cleanup = () => {
    audio.pause();
    audio.src = '';
    overlay.hidden = true;
    overlay.innerHTML = '';
  };

  function render() {
    const s = sentences[idx];
    const result = checkedResults[idx];

    overlay.innerHTML = `
      <header class="runner-topbar">
        <div class="runner-topbar-left">
          <button class="btn btn-xs" id="dc-exit">
            <span class="material-symbols-rounded" style="font-size:17px;">arrow_back</span>
            ${lang === 'vi' ? 'Thoát' : 'Exit'}
          </button>
          <span class="runner-title">${escapeHtml(data.title)}</span>
          <span class="badge badge-accent">${idx + 1} / ${sentences.length}</span>
        </div>
        <div class="runner-topbar-right">
          <select class="select-field" id="dc-speed" style="min-width:78px;padding:5px 8px;font-size:13px;">
            ${[0.7, 0.8, 0.9, 1.0, 1.1, 1.2].map((sp) => `<option value="${sp}" ${Math.abs(speed - sp) < 0.01 ? 'selected' : ''}>${sp.toFixed(1)}x</option>`).join('')}
          </select>
        </div>
      </header>

      <div style="flex:1;overflow-y:auto;padding:28px 20px;">
        <div class="card" style="max-width:760px;margin:0 auto;padding:26px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
            <span class="badge badge-brand">${escapeHtml(s.speaker || 'Speaker')} · #${idx + 1}</span>
            <button class="btn btn-primary btn-sm" id="dc-play-btn">
              <span class="material-symbols-rounded" style="font-size:20px;">replay</span>
              ${lang === 'vi' ? 'Nghe câu này (Ctrl+Space)' : 'Play Sentence (Ctrl+Space)'}
            </button>
          </div>

          <textarea class="textarea-field" id="dc-input" rows="4" placeholder="${lang === 'vi' ? 'Gõ chính xác câu bạn vừa nghe được…' : 'Type exactly what you hear…'}" style="font-size:15.5px;line-height:1.65;">${escapeHtml(userTexts[idx])}</textarea>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px;">
            <div style="display:flex;gap:8px;">
              <button class="btn btn-success btn-sm" id="dc-check-btn">
                <span class="material-symbols-rounded" style="font-size:18px;">spellcheck</span>
                ${lang === 'vi' ? 'Kiểm tra' : 'Check'}
              </button>
              <button class="btn btn-sm" id="dc-reveal-btn">
                <span class="material-symbols-rounded" style="font-size:18px;">visibility</span>
                ${lang === 'vi' ? 'Xem đáp án' : 'Reveal'}
              </button>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-sm" id="dc-prev" ${idx === 0 ? 'disabled' : ''}>← ${lang === 'vi' ? 'Câu trước' : 'Prev'}</button>
              ${idx < sentences.length - 1
                ? `<button class="btn btn-primary btn-sm" id="dc-next">${lang === 'vi' ? 'Câu tiếp' : 'Next'} →</button>`
                : `<button class="btn btn-success btn-sm" id="dc-finish">${lang === 'vi' ? 'Hoàn thành' : 'Finish'}</button>`}
            </div>
          </div>

          ${result ? `
            <div style="margin-top:18px;padding:16px;border-radius:12px;background:var(--bg-canvas);border:1.5px solid var(--border);">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <strong>${lang === 'vi' ? 'Kết quả so sánh' : 'Word Comparison'}</strong>
                <span class="badge ${result.accuracy >= 85 ? 'badge-done' : 'badge-amber'}">${result.accuracy}%</span>
              </div>
              <div style="font-size:15px;line-height:1.8;">${result.html}</div>
            </div>
          ` : ''}

          ${revealed[idx] ? `
            <div style="margin-top:12px;padding:14px;border-radius:12px;background:var(--listening-soft);border:1px solid var(--listening);">
              <strong style="color:var(--listening);font-size:13px;">Transcript:</strong>
              <p style="margin:6px 0 0;font-weight:600;">${escapeHtml(s.text)}</p>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    overlay.querySelector('#dc-exit')?.addEventListener('click', cleanup);
    overlay.querySelector('#dc-speed')?.addEventListener('change', (e) => { speed = Number(e.target.value); });
    overlay.querySelector('#dc-play-btn')?.addEventListener('click', playCurrentSlice);

    const ta = overlay.querySelector('#dc-input');
    ta?.addEventListener('input', (e) => { userTexts[idx] = e.target.value; });
    ta?.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        playCurrentSlice();
      }
    });

    overlay.querySelector('#dc-check-btn')?.addEventListener('click', () => {
      checkedResults[idx] = diffSentence(userTexts[idx], s.text);
      render();
    });
    overlay.querySelector('#dc-reveal-btn')?.addEventListener('click', () => {
      revealed[idx] = true;
      render();
    });
    overlay.querySelector('#dc-prev')?.addEventListener('click', () => {
      idx = Math.max(0, idx - 1);
      render();
      playCurrentSlice();
    });
    overlay.querySelector('#dc-next')?.addEventListener('click', () => {
      idx = Math.min(sentences.length - 1, idx + 1);
      render();
      playCurrentSlice();
    });
    overlay.querySelector('#dc-finish')?.addEventListener('click', () => {
      const vals = Object.values(checkedResults);
      const avgAcc = vals.length ? Math.round(vals.reduce((a, b) => a + b.accuracy, 0) / vals.length) : 100;
      recordAttempt({
        skill: 'dictation',
        itemId: data.id,
        title: data.title,
        score: avgAcc,
        total: 100,
        band: null
      });
      showToast(lang === 'vi' ? `Đã hoàn thành Dictation (${avgAcc}%)!` : `Dictation complete (${avgAcc}%)!`, 'success');
      cleanup();
      onRefresh?.();
    });
  }

  render();
}
