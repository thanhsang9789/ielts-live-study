// Interactive Dark-Charcoal Speaking Practice Runner
// Features: Mic Consent Modal -> Soundcheck Level Meter -> Examiner TTS -> Part 2 Prep/Talk Timers ->
// MediaRecorder Playback & Download -> Sample Answers -> Optional BYOK AI Speaking Feedback

import { t, getLang } from '../i18n.js';
import { recordAttempt } from '../store.js';
import { VoiceRecorder } from '../utils/audio-recorder.js';
import { speakText, stopSpeaking } from '../utils/tts.js';
import { createCountdown, formatSeconds } from '../utils/timer.js';
import { evaluateWithAI } from '../utils/ai-feedback.js';
import { escapeHtml, openModal, showToast } from '../components/modal.js';

export function openSpeakingRunner({ mode, data, startIndex = 0, onFinish = null }) {
  const lang = getLang();

  // Flatten items into a uniform step list
  const steps = buildSpeakingSteps(mode, data);
  const title = data.title || data.topic || 'Speaking Practice';

  // Step 0: Voice Recording Consent Modal (matches ielmate.com flow)
  openModal({
    title: lang === 'vi' ? 'THU ÂM GIỌNG NÓI' : 'VOICE RECORDING PERMISSION',
    bodyHtml: `
      <p style="margin:0 0 14px;color:var(--text-secondary);">
        ${lang === 'vi'
          ? 'Để luyện phản xạ như phòng thi thật và nghe lại phát âm của chính mình, bạn có thể cho phép trình duyệt sử dụng micro. Bản thu âm chỉ lưu cục bộ trên máy bạn.'
          : 'To simulate the real exam and review your own pronunciation, allow microphone access. Recordings stay strictly local in your browser.'}
      </p>
      <label style="display:flex;align-items:flex-start;gap:10px;padding:10px;border:1px solid var(--border);border-radius:10px;margin-bottom:8px;cursor:pointer;">
        <input type="checkbox" id="mic-consent-1" checked style="margin-top:3px;accent-color:var(--brand);" />
        <span style="font-size:13.5px;">${lang === 'vi' ? 'Tôi đồng ý bật micro để kiểm tra âm thanh và ghi âm câu trả lời.' : 'I agree to enable my microphone for soundcheck and recording.'}</span>
      </label>
      <label style="display:flex;align-items:flex-start;gap:10px;padding:10px;border:1px solid var(--border);border-radius:10px;cursor:pointer;">
        <input type="checkbox" id="mic-consent-2" checked style="margin-top:3px;accent-color:var(--brand);" />
        <span style="font-size:13.5px;">${lang === 'vi' ? 'Tự động đọc câu hỏi bằng giọng giám khảo (TTS) khi chuyển câu.' : 'Auto-read questions aloud with examiner voice (TTS).'}</span>
      </label>
    `,
    actionsHtml: `
      <button class="btn" id="mic-decline-btn">${lang === 'vi' ? 'Luyện không cần Mic' : 'Practice without Mic'}</button>
      <button class="btn btn-primary" id="mic-accept-btn">${lang === 'vi' ? 'Đồng ý & Bắt đầu' : 'Allow & Start'}</button>
    `,
    onMount: (root, close) => {
      root.querySelector('#mic-decline-btn')?.addEventListener('click', () => {
        const autoTts = root.querySelector('#mic-consent-2')?.checked;
        close();
        launchStage({ title, itemId: data.id, steps, startIndex, useMic: false, autoTts, onFinish });
      });
      root.querySelector('#mic-accept-btn')?.addEventListener('click', () => {
        const c1 = root.querySelector('#mic-consent-1')?.checked;
        const autoTts = root.querySelector('#mic-consent-2')?.checked;
        close();
        launchStage({ title, itemId: data.id, steps, startIndex, useMic: Boolean(c1), autoTts, onFinish });
      });
    }
  });
}

function buildSpeakingSteps(mode, data) {
  if (mode === 'paper') {
    const out = [];
    (data.part1?.questions || []).forEach((q, i) => {
      out.push({ part: 1, label: `Part 1 · Q${i + 1}`, text: q.text, sampleAnswer: q.sampleAnswer, vocab: q.vocab || [] });
    });
    if (data.part2) {
      out.push({
        part: 2,
        label: 'Part 2 · Cue Card',
        text: data.part2.topic,
        bullets: data.part2.bullets || [],
        prepSeconds: data.part2.prepSeconds || 60,
        talkSeconds: data.part2.talkSeconds || 120,
        sampleAnswer: data.part2.sampleAnswer,
        vocab: data.part2.vocab || []
      });
    }
    (data.part3?.questions || []).forEach((q, i) => {
      out.push({ part: 3, label: `Part 3 · Q${i + 1}`, text: q.text, sampleAnswer: q.sampleAnswer, vocab: [] });
    });
    return out;
  }

  if (mode === 'part2') {
    const out = [{
      part: 2,
      label: 'Part 2 · Cue Card',
      text: data.topic,
      bullets: data.bullets || [],
      prepSeconds: data.prepSeconds || 60,
      talkSeconds: data.talkSeconds || 120,
      sampleAnswer: data.sampleAnswer,
      vocab: data.vocab || []
    }];
    (data.part3FollowUps || []).forEach((q, i) => {
      out.push({ part: 3, label: `Part 3 Follow-up · Q${i + 1}`, text: q.text, sampleAnswer: q.sampleAnswer, vocab: [] });
    });
    return out;
  }

  const partNum = mode === 'part3' ? 3 : 1;
  return (data.questions || []).map((q, i) => ({
    part: partNum,
    label: `Part ${partNum} · Q${i + 1}`,
    text: q.text,
    sampleAnswer: q.sampleAnswer,
    vocab: q.vocab || []
  }));
}

function launchStage({ title, itemId, steps, startIndex, useMic, autoTts, onFinish }) {
  const overlay = document.getElementById('runner-overlay');
  const lang = getLang();
  overlay.hidden = false;
  overlay.className = 'runner-overlay speaking-runner';

  const recorder = new VoiceRecorder();
  let phase = useMic ? 'soundcheck' : 'question';
  let currentIdx = Math.min(startIndex, Math.max(0, steps.length - 1));
  let isRecording = false;
  let showSample = false;
  let micDetected = false;
  let micReady = false;
  let recordings = {}; // { [idx]: { url, transcript } }
  let aiNotes = {};
  let activeTimer = null;
  let timerLabel = '';
  let cueSubPhase = 'prep'; // 'prep' | 'talk'

  const cleanup = () => {
    activeTimer?.stop();
    stopSpeaking();
    recorder.dispose();
    overlay.hidden = true;
    overlay.className = 'runner-overlay';
    overlay.innerHTML = '';
  };

  async function setupMic() {
    try {
      await recorder.initMic((level) => {
        const dots = overlay.querySelectorAll('.mic-dot');
        const lit = Math.round(level * dots.length);
        dots.forEach((d, i) => d.classList.toggle('active', i < lit));
        if (level > 0.14 && !micDetected) {
          micDetected = true;
          const btn = overlay.querySelector('#sc-start-btn');
          if (btn) btn.disabled = false;
          const status = overlay.querySelector('#sc-status');
          if (status) {
            status.textContent = lang === 'vi' ? '✓ Micro hoạt động tốt! Bạn có thể bắt đầu.' : '✓ Microphone detected! Ready to begin.';
            status.style.color = '#4ade80';
          }
        }
      });
      micReady = true;
    } catch (err) {
      micReady = false;
      const status = overlay.querySelector('#sc-status');
      if (status) {
        status.textContent = (lang === 'vi' ? 'Không thể truy cập micro: ' : 'Microphone unavailable: ') + err.message;
        status.style.color = '#f87171';
      }
      const btn = overlay.querySelector('#sc-start-btn');
      if (btn) btn.disabled = false;
    }
  }

  function startPart2Timer(step) {
    activeTimer?.stop();
    const secs = cueSubPhase === 'prep' ? (step.prepSeconds || 60) : (step.talkSeconds || 120);
    timerLabel = formatSeconds(secs);
    activeTimer = createCountdown(secs, {
      onTick: (_, formatted) => {
        timerLabel = formatted;
        const el = overlay.querySelector('#sp-timer-val');
        if (el) el.textContent = formatted;
      },
      onExpire: () => {
        if (cueSubPhase === 'prep') {
          cueSubPhase = 'talk';
          showToast(lang === 'vi' ? 'Hết 1 phút chuẩn bị — Bắt đầu nói (2 phút)!' : 'Prep time up — Start speaking (2 mins)!', 'warning');
          render();
          startPart2Timer(step);
        } else {
          showToast(lang === 'vi' ? 'Hết 2 phút nói Part 2!' : '2-minute speaking time finished!', 'success');
        }
      }
    });
    activeTimer.start();
  }

  function render() {
    const step = steps[currentIdx];
    const rec = recordings[currentIdx];

    overlay.innerHTML = `
      <header class="runner-topbar" style="background:#ffffff;color:#18181b;">
        <div class="runner-topbar-left">
          <img src="./assets/icons/mascot.svg" alt="" style="width:28px;height:28px;" />
          <span class="runner-title">${escapeHtml(title)}</span>
          <span class="badge badge-accent">${currentIdx + 1} / ${steps.length}</span>
        </div>
        <div class="runner-topbar-right">
          <span class="badge" style="color:#15803d;background:#dcfce7;">
            <span class="material-symbols-rounded" style="font-size:15px;">${micReady ? 'mic' : 'mic_off'}</span>
            ${micReady ? 'Mic OK' : 'No Mic'}
          </span>
          <button class="btn btn-sm" id="sp-exit-btn" style="color:#18181b;">
            <span class="material-symbols-rounded" style="font-size:17px;">close</span>
            ${t('exitBtn')}
          </button>
        </div>
      </header>

      <div class="speaking-runner-stage">
        ${phase === 'soundcheck' ? `
          <div class="speaking-card-dark" style="text-align:center;">
            <span class="material-symbols-rounded" style="font-size:46px;color:#4ade80;">graphic_eq</span>
            <h2 style="margin:10px 0 6px;font-size:22px;">${lang === 'vi' ? 'Kiểm tra Micro — Nói thử vài từ' : 'Mic Soundcheck — Say a few words'}</h2>
            <p id="sc-status" style="color:#a1a1aa;margin:0 0 10px;font-size:14px;">
              ${lang === 'vi' ? 'Hãy đọc thử: "Hello, my name is Hai and I am preparing for IELTS."' : 'Try saying: "Hello, I am preparing for my IELTS Speaking test."'}
            </p>
            <div class="mic-meter-dots">
              ${Array.from({ length: 12 }).map(() => '<span class="mic-dot"></span>').join('')}
            </div>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:22px;flex-wrap:wrap;">
              <button class="btn" id="sc-skip-btn" style="background:#32363f;border-color:#454b57;color:#fff;">
                ${lang === 'vi' ? 'Bỏ qua kiểm tra' : 'Skip soundcheck'}
              </button>
              <button class="btn btn-primary" id="sc-start-btn" ${micDetected ? '' : 'disabled'}>
                <span class="material-symbols-rounded" style="font-size:19px;">play_arrow</span>
                ${lang === 'vi' ? 'BẮT ĐẦU' : 'START'}
              </button>
            </div>
          </div>
        ` : `
          <div class="speaking-card-dark">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
              <span class="badge" style="background:rgba(34,197,94,0.18);color:#4ade80;">${escapeHtml(step.label)}</span>
              <div style="display:flex;align-items:center;gap:8px;">
                ${step.part === 2 ? `
                  <span class="timer-pill" style="background:#181a1f;border-color:#3f444e;color:#facc15;">
                    <span class="material-symbols-rounded" style="font-size:17px;">timer</span>
                    <span>${cueSubPhase === 'prep' ? 'Prep' : 'Talk'}:</span>
                    <strong id="sp-timer-val">${timerLabel || formatSeconds(step.prepSeconds || 60)}</strong>
                  </span>
                  <button class="btn btn-xs" id="sp-toggle-cue-phase" style="background:#32363f;border-color:#454b57;color:#fff;">
                    ${cueSubPhase === 'prep' ? (lang === 'vi' ? 'Chuyển sang 2 phút nói' : 'Switch to 2m Talk') : (lang === 'vi' ? 'Reset 1p chuẩn bị' : 'Reset 1m Prep')}
                  </button>
                ` : ''}
                <button class="btn btn-xs" id="sp-tts-btn" style="background:#32363f;border-color:#454b57;color:#fff;">
                  <span class="material-symbols-rounded" style="font-size:16px;">volume_up</span>
                  ${lang === 'vi' ? 'Đọc câu hỏi' : 'Read aloud'}
                </button>
              </div>
            </div>

            <h2 style="margin:0 0 14px;font-size:22px;line-height:1.45;color:#ffffff;">${escapeHtml(step.text)}</h2>

            ${step.bullets ? `
              <div style="background:#1e2024;border:1px solid #363a42;border-radius:12px;padding:14px 18px;margin-bottom:16px;">
                <p style="margin:0 0 6px;font-weight:700;color:#facc15;font-size:13.5px;">You should say:</p>
                <ul style="margin:0;padding-left:20px;line-height:1.85;color:#e4e4e7;">
                  ${step.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            ${micReady ? `
              <div class="mic-meter-dots" style="margin:12px 0;">
                ${Array.from({ length: 10 }).map(() => '<span class="mic-dot"></span>').join('')}
              </div>
            ` : ''}

            <!-- Recording Controls -->
            <div style="display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;margin:18px 0;">
              ${micReady ? `
                <button class="btn ${isRecording ? 'btn-primary' : 'btn-success'}" id="sp-record-btn" style="min-width:190px;">
                  <span class="material-symbols-rounded" style="font-size:20px;">${isRecording ? 'stop_circle' : 'mic'}</span>
                  ${isRecording ? (lang === 'vi' ? 'Dừng ghi âm' : 'Stop Recording') : (lang === 'vi' ? 'Bắt đầu ghi âm' : 'Record Answer')}
                </button>
              ` : ''}
              <button class="btn" id="sp-sample-toggle" style="background:#32363f;border-color:#454b57;color:#fff;">
                <span class="material-symbols-rounded" style="font-size:18px;">lightbulb</span>
                ${showSample ? t('hideSample') : t('sampleAnswer')}
              </button>
            </div>

            <!-- Live / Recorded Transcript & Playback -->
            <div id="sp-live-transcript" style="font-size:13.5px;color:#d4d4d8;background:#1b1d22;border-radius:10px;padding:10px 14px;${(isRecording || rec?.transcript) ? '' : 'display:none;'}">
              <strong style="color:#93c5fd;">Transcript:</strong> <span id="sp-transcript-text">${escapeHtml(rec?.transcript || (isRecording ? 'Listening…' : ''))}</span>
            </div>

            ${rec?.url ? `
              <div style="margin-top:14px;padding:12px 14px;background:#1b1d22;border:1px solid #363a42;border-radius:12px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
                <audio controls src="${rec.url}" style="flex:1;min-width:200px;height:36px;"></audio>
                <a class="btn btn-xs" href="${rec.url}" download="speaking-${itemId}-q${currentIdx + 1}.webm" style="background:#32363f;border-color:#454b57;color:#fff;">
                  <span class="material-symbols-rounded" style="font-size:16px;">download</span> .webm
                </a>
                ${rec.transcript ? `
                  <button class="btn btn-amber btn-xs" id="sp-ai-btn">
                    <span class="material-symbols-rounded" style="font-size:16px;">auto_awesome</span>
                    ${t('aiCheck')}
                  </button>
                ` : ''}
              </div>
            ` : ''}

            ${aiNotes[currentIdx] ? `
              <div style="margin-top:14px;padding:14px;background:#172554;border:1px solid #3b82f6;border-radius:12px;font-size:13.5px;white-space:pre-wrap;line-height:1.65;">
                ${escapeHtml(aiNotes[currentIdx])}
              </div>
            ` : ''}

            ${showSample && step.sampleAnswer ? `
              <div style="margin-top:16px;padding:16px;background:rgba(21,128,61,0.16);border:1px solid #22c55e;border-radius:12px;">
                <div style="font-weight:800;color:#4ade80;margin-bottom:6px;">Band 7.5–8.0 Sample Response</div>
                <p style="margin:0 0 10px;line-height:1.7;color:#f4f4f5;">${escapeHtml(step.sampleAnswer)}</p>
                ${(step.vocab || []).length ? `
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${step.vocab.map((v) => `<span class="badge" style="background:#14532d;color:#bbf7d0;">${escapeHtml(v)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <!-- Footer Step Controls -->
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding-top:16px;border-top:1px solid #363a42;">
              <button class="btn btn-sm" id="sp-prev-btn" ${currentIdx === 0 ? 'disabled' : ''} style="background:#32363f;border-color:#454b57;color:#fff;">
                <span class="material-symbols-rounded" style="font-size:18px;">arrow_back</span>
                ${lang === 'vi' ? 'Câu trước' : 'Previous'}
              </button>

              ${currentIdx < steps.length - 1 ? `
                <button class="btn btn-primary btn-sm" id="sp-next-btn">
                  ${lang === 'vi' ? 'Câu tiếp theo' : 'Next Question'}
                  <span class="material-symbols-rounded" style="font-size:18px;">arrow_forward</span>
                </button>
              ` : `
                <button class="btn btn-success btn-sm" id="sp-finish-btn">
                  <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>
                  ${lang === 'vi' ? 'Hoàn thành buổi luyện' : 'Finish Session'}
                </button>
              `}
            </div>
          </div>
        `}
      </div>
    `;

    // Bindings
    overlay.querySelector('#sp-exit-btn')?.addEventListener('click', cleanup);

    overlay.querySelector('#sc-skip-btn')?.addEventListener('click', () => {
      phase = 'question';
      enterQuestion();
    });
    overlay.querySelector('#sc-start-btn')?.addEventListener('click', () => {
      phase = 'question';
      enterQuestion();
    });

    overlay.querySelector('#sp-tts-btn')?.addEventListener('click', () => {
      speakText(step.text);
    });

    overlay.querySelector('#sp-toggle-cue-phase')?.addEventListener('click', () => {
      cueSubPhase = cueSubPhase === 'prep' ? 'talk' : 'prep';
      render();
      startPart2Timer(step);
    });

    overlay.querySelector('#sp-record-btn')?.addEventListener('click', async () => {
      if (!isRecording) {
        isRecording = true;
        recorder.startRecording((txt) => {
          const span = overlay.querySelector('#sp-transcript-text');
          const box = overlay.querySelector('#sp-live-transcript');
          if (box) box.style.display = 'block';
          if (span) span.textContent = txt;
        });
        render();
      } else {
        isRecording = false;
        const result = await recorder.stopRecording();
        recordings[currentIdx] = result;
        render();
      }
    });

    overlay.querySelector('#sp-sample-toggle')?.addEventListener('click', () => {
      showSample = !showSample;
      render();
    });

    overlay.querySelector('#sp-ai-btn')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = lang === 'vi' ? 'Đang chấm AI…' : 'Evaluating…';
      try {
        aiNotes[currentIdx] = await evaluateWithAI({
          skill: 'speaking',
          prompt: step.text,
          responseText: rec.transcript,
          lang
        });
        render();
      } catch (err) {
        showToast(err.message, 'warning', 4500);
        btn.disabled = false;
      }
    });

    overlay.querySelector('#sp-prev-btn')?.addEventListener('click', () => {
      if (isRecording) return showToast(lang === 'vi' ? 'Hãy dừng ghi âm trước.' : 'Stop recording first.', 'warning');
      currentIdx = Math.max(0, currentIdx - 1);
      enterQuestion();
    });

    overlay.querySelector('#sp-next-btn')?.addEventListener('click', () => {
      if (isRecording) return showToast(lang === 'vi' ? 'Hãy dừng ghi âm trước.' : 'Stop recording first.', 'warning');
      currentIdx = Math.min(steps.length - 1, currentIdx + 1);
      enterQuestion();
    });

    overlay.querySelector('#sp-finish-btn')?.addEventListener('click', () => {
      if (isRecording) return showToast(lang === 'vi' ? 'Hãy dừng ghi âm trước.' : 'Stop recording first.', 'warning');
      recordAttempt({
        skill: 'speaking',
        itemId,
        title,
        score: Object.keys(recordings).length,
        total: steps.length,
        band: null,
        details: { mode }
      });
      showToast(lang === 'vi' ? 'Đã lưu kết quả luyện Speaking!' : 'Speaking session saved!', 'success');
      cleanup();
      onFinish?.();
    });
  }

  function enterQuestion() {
    activeTimer?.stop();
    showSample = false;
    cueSubPhase = 'prep';
    const step = steps[currentIdx];
    render();
    if (autoTts && step?.text) {
      speakText(step.text);
    }
    if (step?.part === 2) {
      startPart2Timer(step);
    }
  }

  render();
  if (useMic) {
    setupMic();
  } else {
    enterQuestion();
  }
}
