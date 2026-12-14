// Writing Practice Runner: Split-Pane Prompt/Chart + Bilingual Checkable Outline ("Chèn ý vào bài")
// + Dual-Mode Editor (Scaffolded Template vs Free-Form) + Live Word Count + Band 8 Samples + Optional BYOK AI

import { t, getLang } from '../i18n.js';
import { recordAttempt } from '../store.js';
import { createCountdown, formatSeconds } from '../utils/timer.js';
import { evaluateWithAI } from '../utils/ai-feedback.js';
import { escapeHtml, openModal, showToast } from '../components/modal.js';

function countWords(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function openWritingRunner({ mode = 'single', tasks = [], title, itemId, durationMinutes = 40, onFinish = null }) {
  const overlay = document.getElementById('runner-overlay');
  const lang = getLang();
  overlay.hidden = false;
  overlay.className = 'runner-overlay';

  let activeIdx = 0;
  let editorMode = 'free'; // 'free' | 'scaffold'
  let outlineOpen = true;
  let outlineLang = lang;
  let checkedIdeas = {};   // { [taskIdx-secIdx-ideaIdx]: true }
  let showSample = false;
  let essays = tasks.map(() => '');
  let scaffoldValues = tasks.map((tk) => (tk.scaffolds || [
    { label: 'Introduction', starter: '' },
    { label: 'Body Paragraph 1', starter: '' },
    { label: 'Body Paragraph 2', starter: '' },
    { label: 'Conclusion', starter: '' }
  ]).map(() => ''));
  let aiFeedback = {};

  const timer = createCountdown(durationMinutes * 60, {
    onTick: (rem, formatted) => {
      const el = overlay.querySelector('#wr-timer-text');
      const pill = overlay.querySelector('#wr-timer-pill');
      if (el) el.textContent = formatted;
      if (pill) pill.classList.toggle('urgent', rem <= 180);
    },
    onExpire: () => {
      showToast(lang === 'vi' ? 'Hết giờ làm bài Writing!' : 'Writing timer finished!', 'warning');
    }
  });

  const cleanup = () => {
    timer.stop();
    overlay.hidden = true;
    overlay.className = 'runner-overlay';
    overlay.innerHTML = '';
  };

  function getActiveEssayText() {
    if (editorMode === 'scaffold') {
      return scaffoldValues[activeIdx].filter((p) => p.trim()).join('\n\n');
    }
    return essays[activeIdx] || '';
  }

  function syncScaffoldToFree() {
    const joined = scaffoldValues[activeIdx].filter((p) => p.trim()).join('\n\n');
    if (joined) essays[activeIdx] = joined;
  }

  function syncFreeToScaffold() {
    const parts = (essays[activeIdx] || '').split(/\n{2,}/);
    const boxCount = scaffoldValues[activeIdx].length;
    for (let i = 0; i < boxCount; i++) {
      scaffoldValues[activeIdx][i] = parts[i] || '';
    }
  }

  function render() {
    const task = tasks[activeIdx];
    const text = getActiveEssayText();
    const words = countWords(text);
    const minWords = task.minWords || (task.task === 1 ? 150 : 250);
    const metTarget = words >= minWords;

    const selectedIdeaKeys = Object.keys(checkedIdeas).filter((k) => checkedIdeas[k] && k.startsWith(`${activeIdx}-`));

    overlay.innerHTML = `
      <header class="runner-topbar">
        <div class="runner-topbar-left">
          <button class="btn btn-xs" id="wr-exit-btn">
            <span class="material-symbols-rounded" style="font-size:17px;">arrow_back</span>
            ${t('exitBtn')}
          </button>
          <span class="runner-title">${escapeHtml(title)}</span>
          ${tasks.length > 1 ? `
            <div style="display:flex;gap:5px;">
              ${tasks.map((tk, i) => `
                <button class="btn btn-xs ${i === activeIdx ? 'btn-skill' : ''}" data-tidx="${i}">Task ${tk.task}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="runner-topbar-right">
          <span class="badge ${metTarget ? 'badge-done' : 'badge-amber'}" id="wr-word-pill">
            ${t('wordCount')}: <strong id="wr-word-num">${words}</strong> / ${minWords}
          </span>
          <div class="timer-pill" id="wr-timer-pill">
            <span class="material-symbols-rounded" style="font-size:17px;">schedule</span>
            <span id="wr-timer-text">${formatSeconds(timer.getRemaining())}</span>
          </div>
          <button class="btn btn-primary btn-sm" id="wr-submit-btn">
            <span class="material-symbols-rounded" style="font-size:18px;">save</span>
            ${t('submitWritingBtn')}
          </button>
        </div>
      </header>

      <div class="runner-split" id="wr-split">
        <!-- Left Pane: Prompt, Chart, Checkable Bilingual Outline, Sample Essay -->
        <aside class="split-pane split-pane-left" id="wr-left-pane">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <span class="badge badge-amber">TASK ${task.task} · ${task.durationMinutes || (task.task === 1 ? 20 : 40)} PHÚT · ${minWords} TỪ</span>
            <span class="badge">${escapeHtml(task.essayType || '')}</span>
            <span class="badge">${escapeHtml(task.topic || '')}</span>
          </div>

          <h2 style="margin:0 0 12px;font-size:19px;">${escapeHtml(task.title)}</h2>
          <p style="margin:0 0 14px;line-height:1.7;font-weight:500;">${escapeHtml(task.prompt)}</p>

          ${task.chartImage ? `
            <div style="border:1.5px solid var(--border);border-radius:12px;padding:10px;background:#ffffff;margin-bottom:14px;cursor:zoom-in;" id="wr-chart-zoom">
              <img src="${escapeHtml(task.chartImage)}" alt="Task 1 Chart" style="width:100%;height:auto;display:block;" />
              <div style="text-align:center;font-size:12px;color:#71717a;margin-top:4px;">${lang === 'vi' ? 'Bấm vào biểu đồ để phóng to' : 'Click chart to zoom'}</div>
            </div>
          ` : ''}

          <!-- Expandable Checkable Bilingual Outline Assistant -->
          ${(task.outline || []).length ? `
            <div class="outline-card">
              <div class="outline-header">
                <button class="btn btn-ghost btn-xs" id="wr-outline-toggle" style="padding:2px 4px;font-weight:800;">
                  <span class="material-symbols-rounded" style="font-size:18px;">account_tree</span>
                  ${t('outlineTitle')} (${task.outline.length})
                  <span class="material-symbols-rounded" style="font-size:18px;">${outlineOpen ? 'expand_less' : 'expand_more'}</span>
                </button>
                <div style="display:flex;gap:6px;align-items:center;">
                  <button class="btn btn-xs ${outlineLang === 'vi' ? 'btn-skill' : ''}" data-olang="vi">VI</button>
                  <button class="btn btn-xs ${outlineLang === 'en' ? 'btn-skill' : ''}" data-olang="en">EN</button>
                </div>
              </div>

              ${outlineOpen ? `
                <div>
                  ${task.outline.map((sec, sIdx) => `
                    <div class="outline-section">
                      <div style="font-size:12.5px;font-weight:800;color:var(--writing);margin-bottom:4px;">
                        ${escapeHtml(outlineLang === 'vi' ? (sec.labelVi || sec.section) : sec.section)}
                      </div>
                      ${(sec.ideas || []).map((idea, iIdx) => {
                        const key = `${activeIdx}-${sIdx}-${iIdx}`;
                        const checked = Boolean(checkedIdeas[key]);
                        return `
                          <label class="outline-idea-item">
                            <input type="checkbox" data-idea-key="${key}" ${checked ? 'checked' : ''} style="margin-top:3px;accent-color:var(--writing);" />
                            <span>${escapeHtml(outlineLang === 'vi' ? (idea.vi || idea.en) : (idea.en || idea.vi))}</span>
                          </label>
                        `;
                      }).join('')}
                    </div>
                  `).join('')}

                  <div style="padding:10px 14px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                    <button class="btn btn-skill btn-xs" id="wr-insert-ideas-btn" ${selectedIdeaKeys.length ? '' : 'disabled'}>
                      <span class="material-symbols-rounded" style="font-size:16px;">add_notes</span>
                      ${t('insertOutline')} (${selectedIdeaKeys.length})
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Band 8.0 Sample Essay Toggle -->
          ${(task.samples || []).length ? `
            <div style="margin-top:16px;">
              <button class="btn btn-sm" id="wr-sample-btn" style="width:100%;">
                <span class="material-symbols-rounded" style="font-size:18px;">auto_stories</span>
                ${showSample ? t('hideSample') : `${t('sampleAnswer')} (Band ${task.samples[0].band})`}
              </button>
              ${showSample ? `
                <div class="card" style="margin-top:10px;background:var(--writing-soft);border-color:var(--writing);">
                  <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                    <strong style="color:var(--writing);">Band ${task.samples[0].band} Model Essay</strong>
                    <span class="badge">${task.samples[0].wordCount || countWords(task.samples[0].essay)} words</span>
                  </div>
                  <div style="white-space:pre-line;line-height:1.75;font-size:14px;">${escapeHtml(task.samples[0].essay)}</div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </aside>

        <div class="split-divider" id="wr-divider"></div>

        <!-- Right Pane: Dual-Mode Essay Editor -->
        <section class="split-pane split-pane-right">
          <div class="writing-editor-toolbar">
            <div class="segmented">
              <button class="segmented-btn ${editorMode === 'free' ? 'active' : ''}" id="wr-mode-free">${t('freeMode')}</button>
              <button class="segmented-btn ${editorMode === 'scaffold' ? 'active' : ''}" id="wr-mode-scaffold">${t('scaffoldMode')}</button>
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-xs" id="wr-auto-para">
                <span class="material-symbols-rounded" style="font-size:16px;">format_align_left</span>
                ${t('autoParagraph')}
              </button>
              <button class="btn btn-xs" id="wr-download-txt">
                <span class="material-symbols-rounded" style="font-size:16px;">download</span>
                .txt
              </button>
              <button class="btn btn-amber btn-xs" id="wr-ai-btn">
                <span class="material-symbols-rounded" style="font-size:16px;">auto_awesome</span>
                ${t('aiCheck')}
              </button>
            </div>
          </div>

          ${editorMode === 'free' ? `
            <textarea class="essay-textarea" id="wr-free-textarea" placeholder="${lang === 'vi' ? 'Bắt đầu viết bài IELTS của bạn tại đây…' : 'Start drafting your IELTS essay here…'}">${escapeHtml(essays[activeIdx])}</textarea>
          ` : `
            <div>
              ${(task.scaffolds || [
                { label: 'Introduction (Mở bài)', starter: '' },
                { label: 'Body Paragraph 1 (Thân bài 1)', starter: '' },
                { label: 'Body Paragraph 2 (Thân bài 2)', starter: '' },
                { label: 'Conclusion (Kết bài)', starter: '' }
              ]).map((sc, sIdx) => `
                <div class="scaffold-box">
                  <label>
                    <span>${escapeHtml(sc.label)}</span>
                    ${sc.starter ? `<button class="btn btn-xs" data-use-starter="${sIdx}" type="button">+ Starter</button>` : ''}
                  </label>
                  <textarea data-scaffold-idx="${sIdx}" placeholder="${escapeHtml(sc.starter || '')}">${escapeHtml(scaffoldValues[activeIdx][sIdx] || '')}</textarea>
                </div>
              `).join('')}
            </div>
          `}

          ${aiFeedback[activeIdx] ? `
            <div class="card" style="margin-top:16px;border-color:var(--listening);background:var(--listening-soft);">
              <h4 style="margin:0 0 8px;color:var(--listening);display:flex;align-items:center;gap:6px;">
                <span class="material-symbols-rounded">auto_awesome</span> AI Examiner Feedback
              </h4>
              <div style="white-space:pre-wrap;font-size:14px;line-height:1.7;">${escapeHtml(aiFeedback[activeIdx])}</div>
            </div>
          ` : ''}
        </section>
      </div>
    `;

    // Update live word count badge without full re-render
    const refreshWordBadge = () => {
      const w = countWords(getActiveEssayText());
      const numEl = overlay.querySelector('#wr-word-num');
      const pill = overlay.querySelector('#wr-word-pill');
      if (numEl) numEl.textContent = String(w);
      if (pill) {
        pill.classList.toggle('badge-done', w >= minWords);
        pill.classList.toggle('badge-amber', w < minWords);
      }
    };

    // Split resize
    const divider = overlay.querySelector('#wr-divider');
    const leftPane = overlay.querySelector('#wr-left-pane');
    const split = overlay.querySelector('#wr-split');
    if (divider && leftPane && split) {
      divider.onmousedown = () => {
        divider.classList.add('dragging');
        const onMove = (ev) => {
          const rect = split.getBoundingClientRect();
          const pct = Math.min(68, Math.max(30, ((ev.clientX - rect.left) / rect.width) * 100));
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

    // Bindings
    overlay.querySelector('#wr-exit-btn')?.addEventListener('click', () => {
      if (countWords(getActiveEssayText()) > 5) {
        if (!confirm(lang === 'vi' ? 'Thoát phòng Writing? Nhớ lưu hoặc nộp bài trước nhé.' : 'Leave Writing room?')) return;
      }
      cleanup();
    });

    overlay.querySelectorAll('[data-tidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (editorMode === 'scaffold') syncScaffoldToFree();
        activeIdx = Number(btn.dataset.tidx);
        showSample = false;
        render();
      });
    });

    overlay.querySelector('#wr-chart-zoom')?.addEventListener('click', () => {
      openModal({
        title: task.title,
        maxWidth: '820px',
        bodyHtml: `<img src="${escapeHtml(task.chartImage)}" style="width:100%;height:auto;border-radius:10px;background:#fff;" />`
      });
    });

    overlay.querySelector('#wr-outline-toggle')?.addEventListener('click', () => {
      outlineOpen = !outlineOpen;
      render();
    });
    overlay.querySelectorAll('[data-olang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        outlineLang = btn.dataset.olang;
        render();
      });
    });
    overlay.querySelectorAll('[data-idea-key]').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        checkedIdeas[e.target.dataset.ideaKey] = e.target.checked;
        render();
      });
    });

    overlay.querySelector('#wr-insert-ideas-btn')?.addEventListener('click', () => {
      const lines = [];
      (task.outline || []).forEach((sec, sIdx) => {
        (sec.ideas || []).forEach((idea, iIdx) => {
          const key = `${activeIdx}-${sIdx}-${iIdx}`;
          if (checkedIdeas[key]) {
            lines.push(`- [${sec.section}] ${idea.en || idea.vi}`);
            checkedIdeas[key] = false;
          }
        });
      });
      if (!lines.length) return;
      if (editorMode === 'scaffold') {
        syncScaffoldToFree();
        editorMode = 'free';
      }
      essays[activeIdx] = (essays[activeIdx] ? essays[activeIdx] + '\n\n' : '') + lines.join('\n');
      showToast(lang === 'vi' ? `Đã chèn ${lines.length} ý vào bài viết!` : `Inserted ${lines.length} outline ideas!`, 'success');
      render();
    });

    overlay.querySelector('#wr-sample-btn')?.addEventListener('click', () => {
      showSample = !showSample;
      render();
    });

    overlay.querySelector('#wr-mode-free')?.addEventListener('click', () => {
      if (editorMode === 'scaffold') syncScaffoldToFree();
      editorMode = 'free';
      render();
    });
    overlay.querySelector('#wr-mode-scaffold')?.addEventListener('click', () => {
      if (editorMode === 'free') syncFreeToScaffold();
      editorMode = 'scaffold';
      render();
    });

    overlay.querySelector('#wr-free-textarea')?.addEventListener('input', (e) => {
      essays[activeIdx] = e.target.value;
      refreshWordBadge();
    });

    overlay.querySelectorAll('[data-scaffold-idx]').forEach((ta) => {
      ta.addEventListener('input', (e) => {
        scaffoldValues[activeIdx][Number(e.target.dataset.scaffoldIdx)] = e.target.value;
        refreshWordBadge();
      });
    });

    overlay.querySelectorAll('[data-use-starter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sIdx = Number(btn.dataset.useStarter);
        const starter = task.scaffolds?.[sIdx]?.starter || '';
        if (starter) {
          scaffoldValues[activeIdx][sIdx] = (scaffoldValues[activeIdx][sIdx] ? scaffoldValues[activeIdx][sIdx] + ' ' : '') + starter;
          render();
        }
      });
    });

    overlay.querySelector('#wr-auto-para')?.addEventListener('click', () => {
      if (editorMode === 'scaffold') syncScaffoldToFree();
      const raw = (essays[activeIdx] || '').replace(/\r\n/g, '\n').trim();
      if (!raw) return;
      essays[activeIdx] = raw.split(/\n+/).map((p) => p.trim()).filter(Boolean).join('\n\n');
      editorMode = 'free';
      render();
    });

    overlay.querySelector('#wr-download-txt')?.addEventListener('click', () => {
      const content = `${task.title}\n\nPrompt:\n${task.prompt}\n\nEssay (${countWords(getActiveEssayText())} words):\n${getActiveEssayText()}`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${task.id || 'essay'}.txt`;
      a.click();
    });

    overlay.querySelector('#wr-ai-btn')?.addEventListener('click', async (e) => {
      const essayText = getActiveEssayText();
      if (countWords(essayText) < 25) {
        return showToast(lang === 'vi' ? 'Hãy viết ít nhất 25 từ trước khi chấm AI.' : 'Write at least 25 words before requesting AI feedback.', 'warning');
      }
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = lang === 'vi' ? 'Đang chấm AI…' : 'Grading…';
      try {
        aiFeedback[activeIdx] = await evaluateWithAI({
          skill: 'writing',
          prompt: task.prompt,
          responseText: essayText,
          lang
        });
        render();
      } catch (err) {
        showToast(err.message, 'warning', 5000);
        btn.disabled = false;
        render();
      }
    });

    overlay.querySelector('#wr-submit-btn')?.addEventListener('click', () => {
      if (editorMode === 'scaffold') syncScaffoldToFree();
      const totalWords = essays.reduce((sum, txt) => sum + countWords(txt), 0);
      if (totalWords < 10) {
        return showToast(lang === 'vi' ? 'Bài viết còn quá ngắn để nộp!' : 'Please write your essay before submitting!', 'warning');
      }
      recordAttempt({
        skill: 'writing',
        itemId,
        title,
        score: totalWords,
        total: tasks.reduce((s, tk) => s + (tk.minWords || (tk.task === 1 ? 150 : 250)), 0),
        band: null,
        details: { mode, essays }
      });
      showToast(lang === 'vi' ? `Đã lưu bài Writing (${totalWords} từ) vào lịch sử học!` : `Saved Writing (${totalWords} words) to your history!`, 'success', 3800);
      onFinish?.();
    });
  }

  render();
  timer.start();
}
