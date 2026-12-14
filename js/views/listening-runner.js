// Listening Practice Runner: Custom Audio Control Bar (0.7x-1.5x Speed, Seek, Volume) + Questions + Transcript Review

import { t, getLang } from '../i18n.js';
import { recordAttempt } from '../store.js';
import { createCountdown, formatSeconds } from '../utils/timer.js';
import { rawToBand, checkAnswerMatch } from '../utils/band-calc.js';
import { speakText, stopSpeaking } from '../utils/tts.js';
import { flattenQuestions, renderQuestionGroups } from '../components/question-renderer.js';
import { escapeHtml, showToast } from '../components/modal.js';

export function openListeningRunner({ itemId, title, durationMinutes = 10, sections = [], onFinish = null }) {
  const overlay = document.getElementById('runner-overlay');
  const lang = getLang();
  overlay.hidden = false;
  overlay.className = 'runner-overlay';

  let activeSecIdx = 0;
  let answers = {};
  let submitted = false;
  let showTranscript = false;
  let scoreSummary = null;
  let playbackRate = 1.0;
  let volume = 1.0;
  let muted = false;
  let fontSize = 15;
  let focusLevel = 'off';

  const audio = new Audio();
  audio.preload = 'metadata';

  const allQuestions = sections.flatMap((s) => flattenQuestions(s.questionGroups));

  const timer = createCountdown(durationMinutes * 60, {
    onTick: (rem, formatted) => {
      const el = overlay.querySelector('#ls-timer-text');
      const pill = overlay.querySelector('#ls-timer-pill');
      if (el) el.textContent = formatted;
      if (pill) pill.classList.toggle('urgent', rem <= 60);
    },
    onExpire: () => {
      if (!submitted) {
        showToast(lang === 'vi' ? 'Hết giờ! Tự động nộp bài.' : 'Time up! Auto-submitting.', 'warning');
        submitExam();
      }
    }
  });

  function loadSectionAudio(sec) {
    audio.pause();
    if (sec.audio) {
      audio.src = sec.audio;
      audio.playbackRate = playbackRate;
      audio.volume = muted ? 0 : volume;
      audio.load();
    } else {
      audio.removeAttribute('src');
    }
  }

  const cleanup = () => {
    timer.stop();
    audio.pause();
    audio.src = '';
    stopSpeaking();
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
    const band = rawToBand(correct, allQuestions.length, 'listening');
    scoreSummary = { correct, total: allQuestions.length, band };
    recordAttempt({
      skill: 'listening',
      itemId,
      title,
      score: correct,
      total: allQuestions.length,
      band
    });
    showToast(`Listening Band ${band} (${correct}/${allQuestions.length})`, 'success', 4500);
    render();
    onFinish?.();
  }

  function updateAudioUi() {
    const playIcon = overlay.querySelector('#ls-play-icon');
    const timeEl = overlay.querySelector('#ls-audio-time');
    const seekEl = overlay.querySelector('#ls-audio-seek');
    if (playIcon) playIcon.textContent = audio.paused ? 'play_arrow' : 'pause';
    const cur = audio.currentTime || 0;
    const dur = isFinite(audio.duration) ? audio.duration : 0;
    if (timeEl) timeEl.textContent = `${formatSeconds(cur)} / ${formatSeconds(dur)}`;
    if (seekEl && dur > 0) {
      seekEl.max = String(Math.floor(dur));
      seekEl.value = String(Math.floor(cur));
    }
  }

  audio.addEventListener('timeupdate', updateAudioUi);
  audio.addEventListener('loadedmetadata', updateAudioUi);
  audio.addEventListener('play', updateAudioUi);
  audio.addEventListener('pause', updateAudioUi);
  audio.addEventListener('ended', updateAudioUi);

  function render() {
    const sec = sections[activeSecIdx];
    overlay.className = `runner-overlay ${focusLevel === 'partial' ? 'focus-partial' : focusLevel === 'full' ? 'focus-full' : ''}`;

    overlay.innerHTML = `
      <header class="runner-topbar">
        <div class="runner-topbar-left">
          <button class="btn btn-xs" id="ls-exit-btn">
            <span class="material-symbols-rounded" style="font-size:17px;">arrow_back</span>
            ${t('exitBtn')}
          </button>
          <span class="runner-title">${escapeHtml(title)}</span>
          ${sec.accent ? `<span class="badge badge-accent runner-topbar-secondary">${escapeHtml(sec.accent)}</span>` : ''}
        </div>
        <div class="runner-topbar-right">
          <button class="btn btn-xs runner-topbar-secondary" id="ls-font-down">A-</button>
          <button class="btn btn-xs runner-topbar-secondary" id="ls-font-up">A+</button>
          <select class="select-field runner-topbar-secondary" id="ls-focus-sel" style="min-width:110px;padding:5px 8px;font-size:12.5px;">
            <option value="off" ${focusLevel === 'off' ? 'selected' : ''}>${t('focusMode')}: ${t('focusOff')}</option>
            <option value="partial" ${focusLevel === 'partial' ? 'selected' : ''}>${t('focusMode')}: ${t('focusPartial')}</option>
            <option value="full" ${focusLevel === 'full' ? 'selected' : ''}>${t('focusMode')}: ${t('focusFull')}</option>
          </select>
          <div class="timer-pill" id="ls-timer-pill">
            <span class="material-symbols-rounded" style="font-size:17px;">schedule</span>
            <span id="ls-timer-text">${formatSeconds(timer.getRemaining())}</span>
          </div>
        </div>
      </header>

      <!-- Top Audio Player Control Bar (matching ielmate.com) -->
      <div class="audio-bar">
        <button class="audio-play-btn" id="ls-play-btn" aria-label="Play or Pause">
          <span class="material-symbols-rounded" id="ls-play-icon" style="font-size:24px;">${audio.paused ? 'play_arrow' : 'pause'}</span>
        </button>
        <span class="audio-time" id="ls-audio-time">${formatSeconds(audio.currentTime || 0)} / ${formatSeconds(isFinite(audio.duration) ? audio.duration : 0)}</span>
        <input type="range" class="audio-seek" id="ls-audio-seek" min="0" max="${Math.floor(isFinite(audio.duration) ? audio.duration : 100)}" value="${Math.floor(audio.currentTime || 0)}" />

        <button class="icon-square-btn" id="ls-mute-btn" title="Mute / Unmute" style="width:34px;height:34px;">
          <span class="material-symbols-rounded" style="font-size:18px;">${muted ? 'volume_off' : 'volume_up'}</span>
        </button>
        <input type="range" id="ls-vol" min="0" max="1" step="0.05" value="${muted ? 0 : volume}" style="width:74px;accent-color:var(--listening);" />

        <select class="select-field" id="ls-speed" style="min-width:78px;padding:5px 8px;font-size:13px;">
          ${[0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5].map((sp) => `
            <option value="${sp}" ${Math.abs(playbackRate - sp) < 0.01 ? 'selected' : ''}>${sp.toFixed(1)}x</option>
          `).join('')}
        </select>

        ${sections.length > 1 ? `
          <div style="display:flex;gap:5px;margin-left:auto;">
            ${sections.map((s, idx) => `
              <button class="btn btn-xs ${idx === activeSecIdx ? 'btn-skill' : ''}" data-sidx="${idx}">Sec ${s.number}</button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      ${scoreSummary ? `
        <div style="background:var(--success-soft);border-bottom:1.5px solid var(--success);padding:12px 24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <strong style="font-size:18px;color:var(--success);">Band ${scoreSummary.band}</strong>
            <span style="font-weight:700;">${lang === 'vi' ? 'Đúng' : 'Correct'}: ${scoreSummary.correct} / ${scoreSummary.total}</span>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm" id="ls-toggle-transcript">
              <span class="material-symbols-rounded" style="font-size:17px;">subtitles</span>
              ${showTranscript ? t('hideTranscript') : t('showTranscript')}
            </button>
            <button class="btn btn-sm btn-success" id="ls-done-close">${lang === 'vi' ? 'Quay về danh sách' : 'Back to Catalog'}</button>
          </div>
        </div>
      ` : ''}

      <!-- Single-Column Questions & Optional Post-Submit Transcript -->
      <div style="flex:1;overflow-y:auto;padding:22px 24px;">
        <div style="max-width:860px;margin:0 auto;font-size:${fontSize}px;">
          <h2 style="margin:0 0 16px;font-size:20px;">${escapeHtml(sec.title)}</h2>

          ${submitted && showTranscript && (sec.transcript || []).length ? `
            <div class="card" style="margin-bottom:18px;background:var(--bg-surface);">
              <h3 style="margin:0 0 10px;font-size:16px;color:var(--listening);">Audio Transcript</h3>
              ${sec.transcript.map((line) => `
                <p style="margin:0 0 8px;line-height:1.65;">
                  <strong style="color:var(--brand);">${escapeHtml(line.speaker)}:</strong> ${escapeHtml(line.text)}
                </p>
              `).join('')}
            </div>
          ` : ''}

          <div id="ls-questions-root"></div>
        </div>
      </div>

      <footer class="runner-bottombar">
        <div class="q-nav-pills">
          ${allQuestions.map((q) => {
            const val = answers[q.number];
            let cls = 'q-pill';
            if (submitted) cls += checkAnswerMatch(val, q.answer) ? ' correct' : ' wrong';
            else if (val && String(val).trim()) cls += ' answered';
            return `<button class="${cls}" data-jump="${q.number}">${q.number}</button>`;
          }).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
          <span class="badge runner-bottombar-secondary">${Object.values(answers).filter((v) => String(v || '').trim()).length} / ${allQuestions.length}</span>
          ${!submitted ? `
            <button class="btn btn-primary btn-sm" id="ls-submit-btn">
              <span class="material-symbols-rounded" style="font-size:18px;">send</span>
              ${t('submitBtn')}
            </button>
          ` : ''}
        </div>
      </footer>
    `;

    const qRoot = overlay.querySelector('#ls-questions-root');
    renderQuestionGroups(qRoot, sec.questionGroups, {
      answers,
      submitted,
      showHints: false,
      onAnswer: (qNum, value) => {
        answers[qNum] = value;
        const pill = overlay.querySelector(`.q-pill[data-jump="${qNum}"]`);
        if (pill && !submitted) pill.classList.toggle('answered', Boolean(String(value || '').trim()));
        const groupEl = qRoot.querySelector(`input[name="q-${qNum}"]`)?.closest('.q-item');
        if (groupEl) {
          groupEl.querySelectorAll('.q-option-label').forEach((lbl) => {
            lbl.classList.toggle('selected', Boolean(lbl.querySelector('input')?.checked));
          });
        }
      }
    });

    // Audio controls
    overlay.querySelector('#ls-play-btn')?.addEventListener('click', () => {
      if (!sec.audio) {
        // Web Speech API fallback if user created a test with transcript but no MP3
        const fullText = (sec.transcript || []).map((x) => x.text).join(' ');
        if (fullText) {
          speakText(fullText, { rate: playbackRate });
          showToast('Playing transcript via browser speech synthesis.', 'info');
        }
        return;
      }
      if (audio.paused) {
        audio.play().catch((err) => showToast('Audio playback error: ' + err.message, 'danger'));
      } else {
        audio.pause();
      }
    });

    overlay.querySelector('#ls-audio-seek')?.addEventListener('input', (e) => {
      audio.currentTime = Number(e.target.value);
    });

    overlay.querySelector('#ls-mute-btn')?.addEventListener('click', () => {
      muted = !muted;
      audio.volume = muted ? 0 : volume;
      render();
    });

    overlay.querySelector('#ls-vol')?.addEventListener('input', (e) => {
      volume = Number(e.target.value);
      muted = volume === 0;
      audio.volume = volume;
    });

    overlay.querySelector('#ls-speed')?.addEventListener('change', (e) => {
      playbackRate = Number(e.target.value);
      audio.playbackRate = playbackRate;
    });

    overlay.querySelectorAll('[data-sidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSecIdx = Number(btn.dataset.sidx);
        loadSectionAudio(sections[activeSecIdx]);
        render();
      });
    });

    overlay.querySelector('#ls-exit-btn')?.addEventListener('click', () => {
      if (!submitted && Object.keys(answers).length > 0) {
        if (!confirm(lang === 'vi' ? 'Rời khỏi phòng thi Listening?' : 'Leave this Listening test?')) return;
      }
      cleanup();
    });
    overlay.querySelector('#ls-done-close')?.addEventListener('click', cleanup);
    overlay.querySelector('#ls-font-down')?.addEventListener('click', () => { fontSize = Math.max(13, fontSize - 1); render(); });
    overlay.querySelector('#ls-font-up')?.addEventListener('click', () => { fontSize = Math.min(20, fontSize + 1); render(); });
    overlay.querySelector('#ls-focus-sel')?.addEventListener('change', (e) => { focusLevel = e.target.value; render(); });
    overlay.querySelector('#ls-toggle-transcript')?.addEventListener('click', () => { showTranscript = !showTranscript; render(); });

    overlay.querySelectorAll('[data-jump]').forEach((pill) => {
      pill.addEventListener('click', () => {
        const qNum = Number(pill.dataset.jump);
        const targetIdx = sections.findIndex((s) => flattenQuestions(s.questionGroups).some((q) => q.number === qNum));
        if (targetIdx >= 0 && targetIdx !== activeSecIdx) {
          activeSecIdx = targetIdx;
          loadSectionAudio(sections[activeSecIdx]);
          render();
        }
        setTimeout(() => overlay.querySelector(`#q-anchor-${qNum}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30);
      });
    });

    overlay.querySelector('#ls-submit-btn')?.addEventListener('click', submitExam);
  }

  loadSectionAudio(sections[0]);
  render();
  timer.start();
}
