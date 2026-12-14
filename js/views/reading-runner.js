// Reading Practice Runner: Mode Modal -> Resizable Split-Pane, Text Highlighter, Focus Mode, Band Grading

import { t, getLang } from '../i18n.js';
import { getState, setDefaultPracticeMode, recordAttempt } from '../store.js';
import { createCountdown, formatSeconds } from '../utils/timer.js';
import { rawToBand, checkAnswerMatch } from '../utils/band-calc.js';
import { flattenQuestions, renderQuestionGroups } from '../components/question-renderer.js';
import { escapeHtml, openModal, showToast } from '../components/modal.js';

export function openReadingRunner({ itemId, title, durationMinutes = 20, passages = [], onFinish = null }) {
  const { defaultPracticeMode } = getState();
  if (defaultPracticeMode) {
    launchReadingRoom({ itemId, title, durationMinutes, passages, mode: defaultPracticeMode, onFinish });
    return;
  }

  const lang = getLang();
  openModal({
    title: t('modeModalTitle'),
    bodyHtml: `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
        <button class="card card-clickable" id="pick-exam-mode" style="text-align:left;">
          <span class="material-symbols-rounded" style="font-size:28px;color:var(--reading);">computer</span>
          <h4 style="margin:8px 0 4px;font-size:15px;">${t('modeExamTitle')}</h4>
          <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">${t('modeExamDesc')}</p>
        </button>
        <button class="card card-clickable" id="pick-practice-mode" style="text-align:left;">
          <span class="material-symbols-rounded" style="font-size:28px;color:var(--speaking);">school</span>
          <h4 style="margin:8px 0 4px;font-size:15px;">${t('modePracticeTitle')}</h4>
          <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">${t('modePracticeDesc')}</p>
        </button>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-secondary);cursor:pointer;">
        <input type="checkbox" id="remember-mode-chk" style="accent-color:var(--brand);" />
        <span>${lang === 'vi' ? 'Không hỏi lại lần sau (có thể đổi trong Cài đặt)' : 'Do not ask again next time (changeable in Settings)'}</span>
      </label>
    `,
    onMount: (root, close) => {
      const launch = (mode) => {
        if (root.querySelector('#remember-mode-chk')?.checked) {
          setDefaultPracticeMode(mode);
        }
        close();
        launchReadingRoom({ itemId, title, durationMinutes, passages, mode, onFinish });
      };
      root.querySelector('#pick-exam-mode')?.addEventListener('click', () => launch('exam'));
      root.querySelector('#pick-practice-mode')?.addEventListener('click', () => launch('practice'));
    }
  });
}

function launchReadingRoom({ itemId, title, durationMinutes, passages, mode, onFinish }) {
  const overlay = document.getElementById('runner-overlay');
  const lang = getLang();
  overlay.hidden = false;
  overlay.className = 'runner-overlay';

  let activePassageIdx = 0;
  let fontSize = 15.5;
  let focusLevel = 'off'; // 'off' | 'partial' | 'full'
  let showHints = false;
  let submitted = false;
  let answers = {};
  let scoreSummary = null;
  let passageHtmlStore = passages.map((p) => p.passageHtml);

  const allQuestions = passages.flatMap((p) => flattenQuestions(p.questionGroups));
  const timer = createCountdown(durationMinutes * 60, {
    onTick: (rem, formatted) => {
      const el = overlay.querySelector('#rd-timer-text');
      const pill = overlay.querySelector('#rd-timer-pill');
      if (el) el.textContent = formatted;
      if (pill) pill.classList.toggle('urgent', rem <= 120);
    },
    onExpire: () => {
      if (!submitted) {
        showToast(lang === 'vi' ? 'Hết giờ! Tự động nộp bài.' : 'Time is up! Auto-submitting.', 'warning');
        submitExam();
      }
    }
  });

  const cleanup = () => {
    timer.stop();
    overlay.hidden = true;
    overlay.className = 'runner-overlay';
    overlay.innerHTML = '';
  };

  function submitExam() {
    if (submitted) return;
    if (!Object.keys(answers).length) {
      showToast(lang === 'vi' ? 'Bạn chưa điền đáp án nào!' : 'No answers entered yet!', 'warning');
      return;
    }
    submitted = true;
    timer.stop();
    let correct = 0;
    for (const q of allQuestions) {
      if (checkAnswerMatch(answers[q.number], q.answer)) correct++;
    }
    const band = rawToBand(correct, allQuestions.length, 'reading');
    scoreSummary = { correct, total: allQuestions.length, band };
    recordAttempt({
      skill: 'reading',
      itemId,
      title,
      score: correct,
      total: allQuestions.length,
      band,
      details: { mode }
    });
    showToast(`Reading Band ${band} (${correct}/${allQuestions.length})`, 'success', 4500);
    render();
    onFinish?.();
  }

  function highlightSelection() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) {
      showToast(lang === 'vi' ? 'Hãy bôi đen đoạn văn trước rồi bấm Highlight.' : 'Select text in the passage first, then click Highlight.', 'info');
      return;
    }
    const passageEl = overlay.querySelector('#rd-passage-content');
    if (!passageEl || !passageEl.contains(sel.anchorNode)) return;
    try {
      const range = sel.getRangeAt(0);
      const mark = document.createElement('mark');
      mark.className = 'user-highlight';
      mark.title = lang === 'vi' ? 'Bấm để bỏ highlight' : 'Click to remove highlight';
      range.surroundContents(mark);
      sel.removeAllRanges();
      passageHtmlStore[activePassageIdx] = passageEl.innerHTML;
    } catch {
      showToast(lang === 'vi' ? 'Hãy chọn trong cùng một đoạn văn để highlight.' : 'Select text within a single paragraph to highlight.', 'warning');
    }
  }

  function render() {
    const currentPassage = passages[activePassageIdx];
    overlay.className = `runner-overlay ${focusLevel === 'partial' ? 'focus-partial' : focusLevel === 'full' ? 'focus-full' : ''}`;

    overlay.innerHTML = `
      <header class="runner-topbar">
        <div class="runner-topbar-left">
          <button class="btn btn-xs" id="rd-exit-btn">
            <span class="material-symbols-rounded" style="font-size:17px;">arrow_back</span>
            ${t('exitBtn')}
          </button>
          <span class="runner-title">${escapeHtml(title)}</span>
          <span class="badge badge-accent runner-topbar-secondary">${mode === 'exam' ? 'CBT Exam' : 'Practice'}</span>
        </div>

        <div class="runner-topbar-right">
          <button class="btn btn-xs runner-topbar-secondary" id="rd-font-down" title="Decrease font">A-</button>
          <button class="btn btn-xs runner-topbar-secondary" id="rd-font-up" title="Increase font">A+</button>
          <select class="select-field runner-topbar-secondary" id="rd-focus-sel" style="min-width:110px;padding:5px 8px;font-size:12.5px;">
            <option value="off" ${focusLevel === 'off' ? 'selected' : ''}>${t('focusMode')}: ${t('focusOff')}</option>
            <option value="partial" ${focusLevel === 'partial' ? 'selected' : ''}>${t('focusMode')}: ${t('focusPartial')}</option>
            <option value="full" ${focusLevel === 'full' ? 'selected' : ''}>${t('focusMode')}: ${t('focusFull')}</option>
          </select>
          ${mode === 'practice' && !submitted ? `
            <button class="btn btn-xs" id="rd-hint-btn">
              <span class="material-symbols-rounded" style="font-size:16px;">lightbulb</span>
              ${showHints ? (lang === 'vi' ? 'Ẩn gợi ý' : 'Hide Hints') : (lang === 'vi' ? 'Gợi ý' : 'Hints')}
            </button>
          ` : ''}
          <div class="timer-pill" id="rd-timer-pill">
            <span class="material-symbols-rounded" style="font-size:17px;">schedule</span>
            <span id="rd-timer-text">${formatSeconds(timer.getRemaining())}</span>
          </div>
        </div>
      </header>

      ${scoreSummary ? `
        <div style="background:var(--success-soft);border-bottom:1.5px solid var(--success);padding:12px 24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <strong style="font-size:18px;color:var(--success);">Band ${scoreSummary.band}</strong>
            <span style="font-weight:700;">${lang === 'vi' ? 'Đúng' : 'Correct'}: ${scoreSummary.correct} / ${scoreSummary.total}</span>
          </div>
          <button class="btn btn-sm btn-success" id="rd-done-close">${lang === 'vi' ? 'Quay về danh sách đề' : 'Back to Catalog'}</button>
        </div>
      ` : ''}

      <div class="runner-split" id="rd-split">
        <!-- Left Pane: Passage -->
        <article class="split-pane split-pane-left" id="rd-left-pane">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border);">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${passages.map((p, i) => `
                <button class="btn btn-xs ${i === activePassageIdx ? 'btn-skill' : ''}" data-pidx="${i}">
                  Passage ${p.number}
                </button>
              `).join('')}
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-xs" id="rd-highlight-btn" title="Highlight selected text">
                <span class="material-symbols-rounded" style="font-size:16px;color:#ca8a04;">ink_highlighter</span>
                Highlight
              </button>
              <button class="btn btn-xs" id="rd-clear-hl-btn" title="Clear highlights">
                <span class="material-symbols-rounded" style="font-size:16px;">format_clear</span>
              </button>
            </div>
          </div>

          <h2 style="margin:0 0 16px;font-size:21px;line-height:1.35;">${escapeHtml(currentPassage.title)}</h2>
          <div class="passage-content" id="rd-passage-content" style="--passage-font-size:${fontSize}px;">
            ${passageHtmlStore[activePassageIdx]}
          </div>
        </article>

        <!-- Resizable Splitter -->
        <div class="split-divider" id="rd-divider" title="Drag to resize"></div>

        <!-- Right Pane: Questions -->
        <section class="split-pane split-pane-right" id="rd-right-pane"></section>
      </div>

      <footer class="runner-bottombar">
        <div class="q-nav-pills">
          ${allQuestions.map((q) => {
            const val = answers[q.number];
            let cls = 'q-pill';
            if (submitted) {
              cls += checkAnswerMatch(val, q.answer) ? ' correct' : ' wrong';
            } else if (val && String(val).trim()) {
              cls += ' answered';
            }
            return `<button class="${cls}" data-jump="${q.number}">${q.number}</button>`;
          }).join('')}
        </div>

        <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
          <span class="badge runner-bottombar-secondary">${Object.values(answers).filter((v) => String(v || '').trim()).length} / ${allQuestions.length}</span>
          ${!submitted ? `
            <button class="btn btn-primary btn-sm" id="rd-submit-btn">
              <span class="material-symbols-rounded" style="font-size:18px;">send</span>
              ${t('submitBtn')}
            </button>
          ` : ''}
        </div>
      </footer>
    `;

    // Render Question Groups in Right Pane
    const qContainer = overlay.querySelector('#rd-right-pane');
    renderQuestionGroups(qContainer, currentPassage.questionGroups, {
      answers,
      submitted,
      showHints,
      onAnswer: (qNum, value) => {
        answers[qNum] = value;
        const pill = overlay.querySelector(`.q-pill[data-jump="${qNum}"]`);
        if (pill && !submitted) {
          pill.classList.toggle('answered', Boolean(String(value || '').trim()));
        }
        // Keep radio styling responsive without destroying focus on text inputs
        const groupEl = qContainer.querySelector(`input[name="q-${qNum}"]`)?.closest('.q-item');
        if (groupEl) {
          groupEl.querySelectorAll('.q-option-label').forEach((lbl) => {
            const inp = lbl.querySelector('input');
            lbl.classList.toggle('selected', Boolean(inp?.checked));
          });
        }
      }
    });

    // Passage highlight click-to-remove
    const passageContent = overlay.querySelector('#rd-passage-content');
    passageContent?.addEventListener('click', (e) => {
      const mark = e.target.closest('mark.user-highlight');
      if (mark) {
        mark.replaceWith(document.createTextNode(mark.textContent));
        passageHtmlStore[activePassageIdx] = passageContent.innerHTML;
      }
    });

    // Split-pane drag resizing
    const divider = overlay.querySelector('#rd-divider');
    const leftPane = overlay.querySelector('#rd-left-pane');
    const split = overlay.querySelector('#rd-split');
    if (divider && leftPane && split) {
      divider.onmousedown = () => {
        divider.classList.add('dragging');
        const onMove = (ev) => {
          const rect = split.getBoundingClientRect();
          const pct = Math.min(72, Math.max(28, ((ev.clientX - rect.left) / rect.width) * 100));
          leftPane.style.width = `${pct}%`;
        };
        const onUp = () => {
          divider.classList.remove('dragging');
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      };
    }

    // Bind controls
    overlay.querySelector('#rd-exit-btn')?.addEventListener('click', () => {
      if (!submitted && Object.keys(answers).length > 0) {
        if (!confirm(lang === 'vi' ? 'Rời khỏi phòng thi? Bài làm chưa nộp sẽ không được lưu.' : 'Leave this test? Unsubmitted answers will be lost.')) return;
      }
      cleanup();
    });
    overlay.querySelector('#rd-done-close')?.addEventListener('click', cleanup);
    overlay.querySelector('#rd-font-down')?.addEventListener('click', () => { fontSize = Math.max(13, fontSize - 1); render(); });
    overlay.querySelector('#rd-font-up')?.addEventListener('click', () => { fontSize = Math.min(21, fontSize + 1); render(); });
    overlay.querySelector('#rd-focus-sel')?.addEventListener('change', (e) => { focusLevel = e.target.value; render(); });
    overlay.querySelector('#rd-hint-btn')?.addEventListener('click', () => { showHints = !showHints; render(); });
    overlay.querySelector('#rd-highlight-btn')?.addEventListener('click', highlightSelection);
    overlay.querySelector('#rd-clear-hl-btn')?.addEventListener('click', () => {
      passageHtmlStore[activePassageIdx] = passages[activePassageIdx].passageHtml;
      render();
    });
    overlay.querySelectorAll('[data-pidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePassageIdx = Number(btn.dataset.pidx);
        render();
      });
    });
    overlay.querySelectorAll('[data-jump]').forEach((pill) => {
      pill.addEventListener('click', () => {
        const qNum = Number(pill.dataset.jump);
        // Find which passage holds qNum
        const targetIdx = passages.findIndex((p) => flattenQuestions(p.questionGroups).some((q) => q.number === qNum));
        if (targetIdx >= 0 && targetIdx !== activePassageIdx) {
          activePassageIdx = targetIdx;
          render();
        }
        setTimeout(() => {
          overlay.querySelector(`#q-anchor-${qNum}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 30);
      });
    });
    overlay.querySelector('#rd-submit-btn')?.addEventListener('click', submitExam);
  }

  render();
  timer.start();
}
