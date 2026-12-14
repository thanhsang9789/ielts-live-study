// Solo Mock Tests ("Thi thử") & 4-Skill Continuous Exam Simulation ("Thi thật 4 kỹ năng")

import { getLang } from '../i18n.js';
import { getCompletion } from '../store.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml } from '../components/modal.js';
import { openListeningRunner } from './listening-runner.js';
import { openReadingRunner } from './reading-runner.js';
import { openWritingRunner } from './writing-runner.js';
import { openSpeakingRunner } from './speaking-runner.js';

export function renderMockView(container, route, manifest, onRefresh) {
  const lang = getLang();
  const isSim = route.page === 'simulation';

  const fullListening = manifest.listening?.[0];
  const fullReading = manifest.reading?.[0];
  const fullWriting = manifest.writing?.twoTask?.[0];
  const fullSpeaking = manifest.speaking?.papers?.[0];

  if (isSim) {
    const stages = [
      { key: 'listening', num: 1, title: 'Listening (40 mins · 40 Qs)', desc: fullListening?.title, item: fullListening, color: 'var(--listening)', icon: 'headphones' },
      { key: 'reading', num: 2, title: 'Reading (60 mins · 40 Qs)', desc: fullReading?.title, item: fullReading, color: 'var(--reading)', icon: 'menu_book' },
      { key: 'writing', num: 3, title: 'Writing (60 mins · Task 1 & 2)', desc: fullWriting?.title, item: fullWriting, color: 'var(--writing)', icon: 'edit_note' },
      { key: 'speaking', num: 4, title: 'Speaking (14 mins · Part 1–3)', desc: fullSpeaking?.title, item: fullSpeaking, color: 'var(--speaking)', icon: 'mic' },
    ];

    container.innerHTML = `
      <div class="card" style="margin-bottom:20px;background:linear-gradient(135deg,var(--brand-soft),var(--bg-surface));border-color:var(--brand);">
        <span class="badge badge-brand" style="margin-bottom:8px;">FULL IELTS EXAM SIMULATION · ~2h 55m</span>
        <h1 style="margin:0 0 8px;font-size:24px;font-weight:800;">
          ${lang === 'vi' ? 'Thi thật 4 kỹ năng (Nghe → Đọc → Viết → Nói)' : '4-Skill Full Exam Simulation (L → R → W → S)'}
        </h1>
        <p style="margin:0;color:var(--text-secondary);max-width:740px;">
          ${lang === 'vi'
            ? 'Hoàn thành lần lượt cả 4 kỹ năng chuẩn thời gian phòng thi thật trên máy tính. Điểm từng kỹ năng sẽ được lưu vào Phân tích cá nhân.'
            : 'Complete all four IELTS sections sequentially under official exam timing. Scores and essays are automatically saved to Personal Analytics.'}
        </p>
      </div>

      <div class="cards-grid-2">
        ${stages.map((st) => {
          const comp = st.item ? getCompletion(st.item.id) : null;
          return `
            <div class="card test-card" style="border-left:5px solid ${st.color};">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span class="badge" style="color:${st.color};font-weight:800;">Stage ${st.num}</span>
                  ${comp ? `<span class="badge badge-done">✓ ${comp.band ? `Band ${comp.band}` : (lang === 'vi' ? 'Đã xong' : 'Done')}</span>` : `<span class="badge">${lang === 'vi' ? 'Chưa thi' : 'Pending'}</span>`}
                </div>
                <h3 class="test-card-title" style="display:flex;align-items:center;gap:8px;">
                  <span class="material-symbols-rounded" style="color:${st.color};">${st.icon}</span>
                  ${st.title}
                </h3>
                <p class="test-card-desc">${escapeHtml(st.desc || '—')}</p>
              </div>
              <div class="test-card-footer">
                <span style="font-size:12.5px;color:var(--text-muted);">${lang === 'vi' ? 'Chuẩn đề CBT' : 'CBT Standard'}</span>
                <button class="btn btn-primary btn-sm" data-sim-stage="${st.key}">
                  <span class="material-symbols-rounded" style="font-size:17px;">play_arrow</span>
                  ${lang === 'vi' ? `Vào phần ${st.num}` : `Start Stage ${st.num}`}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-sim-stage]').forEach((btn) => {
      btn.addEventListener('click', () => launchBySkill(btn.dataset.simStage, { fullListening, fullReading, fullWriting, fullSpeaking }, onRefresh));
    });
    return;
  }

  // Solo Mock Tests ("Thi thử")
  container.innerHTML = `
    <div style="margin-bottom:18px;">
      <h1 style="margin:0 0 6px;font-size:24px;font-weight:800;">${lang === 'vi' ? 'Phòng Thi Thử (Full Mock Tests)' : 'Solo Full Mock Tests'}</h1>
      <p style="margin:0;color:var(--text-secondary);">
        ${lang === 'vi' ? 'Chọn đề thi đầy đủ 40 câu Reading/Listening, 60 phút Writing hoặc 3 phần Speaking để đo band điểm thật.' : 'Pick a full-length timed mock test to benchmark your real IELTS band score.'}
      </p>
    </div>

    <div class="cards-grid-2">
      ${(manifest.reading || []).map((r) => `
        <div class="card test-card">
          <div>
            <span class="badge" style="color:var(--reading);background:var(--reading-soft);margin-bottom:8px;">Full Reading · ${r.durationMinutes}m · ${r.totalQuestions} Qs</span>
            <h3 class="test-card-title">${escapeHtml(r.title)}</h3>
            <p class="test-card-desc">${r.passages.map((p) => `P${p.number}: ${p.title}`).join(' · ')}</p>
          </div>
          <div class="test-card-footer">
            <span class="badge">${getCompletion(r.id) ? `Band ${getCompletion(r.id).band}` : 'Not taken'}</span>
            <button class="btn btn-primary btn-sm" data-mock-rd="${escapeHtml(r.file)}">Start Reading Mock</button>
          </div>
        </div>
      `).join('')}

      ${(manifest.listening || []).map((l) => `
        <div class="card test-card">
          <div>
            <span class="badge" style="color:var(--listening);background:var(--listening-soft);margin-bottom:8px;">Full Listening · ${l.durationMinutes}m · ${l.totalQuestions} Qs</span>
            <h3 class="test-card-title">${escapeHtml(l.title)}</h3>
            <p class="test-card-desc">${l.sections.map((s) => `S${s.number}: ${s.title.replace(/^Section \d+ — /, '')}`).join(' · ')}</p>
          </div>
          <div class="test-card-footer">
            <span class="badge">${getCompletion(l.id) ? `Band ${getCompletion(l.id).band}` : 'Not taken'}</span>
            <button class="btn btn-sm" style="background:var(--listening);border-color:var(--listening);border-bottom-color:var(--listening-lip);color:#fff;" data-mock-ls="${escapeHtml(l.file)}">Start Listening Mock</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('[data-mock-rd]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const data = await loadJson(btn.dataset.mockRd);
      openReadingRunner({ itemId: data.id, title: data.title, durationMinutes: data.durationMinutes, passages: data.passages, onFinish: onRefresh });
    });
  });

  container.querySelectorAll('[data-mock-ls]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const data = await loadJson(btn.dataset.mockLs);
      openListeningRunner({ itemId: data.id, title: data.title, durationMinutes: data.durationMinutes, sections: data.sections, onFinish: onRefresh });
    });
  });
}

async function launchBySkill(skill, refs, onRefresh) {
  if (skill === 'listening' && refs.fullListening) {
    const data = await loadJson(refs.fullListening.file);
    openListeningRunner({ itemId: data.id, title: data.title, durationMinutes: data.durationMinutes, sections: data.sections, onFinish: onRefresh });
  } else if (skill === 'reading' && refs.fullReading) {
    const data = await loadJson(refs.fullReading.file);
    openReadingRunner({ itemId: data.id, title: data.title, durationMinutes: data.durationMinutes, passages: data.passages, onFinish: onRefresh });
  } else if (skill === 'writing' && refs.fullWriting) {
    const data = await loadJson(refs.fullWriting.file);
    openWritingRunner({ mode: 'two-task', tasks: [data.task1, data.task2], title: data.title, itemId: data.id, durationMinutes: 60, onFinish: onRefresh });
  } else if (skill === 'speaking' && refs.fullSpeaking) {
    const data = await loadJson(refs.fullSpeaking.file);
    openSpeakingRunner({ mode: 'paper', data, startIndex: 0, onFinish: onRefresh });
  }
}
