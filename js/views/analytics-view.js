// Personal Analytics Dashboard ("Phân tích cá nhân") & Settings / BYOK AI / Backup ("Cài đặt & AI")

import { t, getLang } from '../i18n.js';
import {
  getState,
  setDefaultPracticeMode,
  updateAiConfig,
  exportFullBackup,
  importFullBackup,
  resetAllProgress,
} from '../store.js';
import { roundIeltsBand } from '../utils/band-calc.js';
import { escapeHtml, openModal, showToast } from '../components/modal.js';

export function renderAnalyticsView(container, allVocabCount) {
  const lang = getLang();
  const state = getState();
  const attempts = state.attempts || [];
  const masteredVocab = Object.keys(state.vocabMastered || {}).length;

  const bandAttempts = attempts.filter((a) => typeof a.band === 'number' && a.band > 0);
  const avgBand = bandAttempts.length
    ? roundIeltsBand(bandAttempts.reduce((s, a) => s + a.band, 0) / bandAttempts.length).toFixed(1)
    : '—';

  const writingWords = attempts
    .filter((a) => a.skill === 'writing')
    .reduce((sum, a) => sum + (Number(a.score) || 0), 0);

  const skillCounts = ['reading', 'listening', 'writing', 'speaking', 'dictation'].map((sk) => ({
    sk,
    count: attempts.filter((a) => a.skill === sk).length,
  }));

  container.innerHTML = `
    <div style="margin-bottom:18px;">
      <h1 style="margin:0 0 4px;font-size:24px;font-weight:800;">${t('navAnalytics')}</h1>
      <p style="margin:0;color:var(--text-secondary);">
        ${lang === 'vi' ? 'Theo dõi tiến độ luyện tập cá nhân lưu trực tiếp trên trình duyệt của bạn.' : 'Track your personal IELTS practice progress saved locally in your browser.'}
      </p>
    </div>

    <div class="stats-grid">
      <div class="card stat-card">
        <span class="stat-label">${lang === 'vi' ? 'Tổng lượt luyện tập' : 'Completed Sessions'}</span>
        <span class="stat-value" style="color:var(--brand);">${attempts.length}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">${lang === 'vi' ? 'Band trung bình (R/L)' : 'Avg Band (R/L)'}</span>
        <span class="stat-value" style="color:var(--listening);">${avgBand}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">${lang === 'vi' ? 'Từ vựng đã thuộc' : 'Vocab Mastered'}</span>
        <span class="stat-value" style="color:var(--speaking);">${masteredVocab} / ${allVocabCount}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">${lang === 'vi' ? 'Tổng từ Writing đã viết' : 'Writing Words Drafted'}</span>
        <span class="stat-value" style="color:var(--writing);">${writingWords.toLocaleString()}</span>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h3 style="margin:0 0 12px;font-size:16px;">${lang === 'vi' ? 'Phân bổ theo kỹ năng' : 'Activity by Skill'}</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;">
        ${skillCounts.map(({ sk, count }) => `
          <div style="padding:12px;border-radius:10px;background:var(--bg-canvas);border:1px solid var(--border);">
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--text-muted);">${sk}</div>
            <div style="font-size:22px;font-weight:800;margin-top:4px;">${count}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 14px;font-size:16px;">${lang === 'vi' ? 'Lịch sử làm bài gần đây' : 'Recent Practice History'}</h3>
      ${attempts.length ? `
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${attempts.slice(0, 25).map((a, idx) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:10px;background:var(--bg-canvas);border:1px solid var(--border);">
              <div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="badge badge-accent" style="text-transform:uppercase;">${escapeHtml(a.skill)}</span>
                  <strong>${escapeHtml(a.title)}</strong>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${new Date(a.date).toLocaleString()}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                ${a.band ? `<span class="badge badge-done">Band ${a.band}</span>` : ''}
                ${a.score != null ? `<span class="badge">${a.score}${a.total ? ` / ${a.total}` : ''}</span>` : ''}
                ${a.details?.essays ? `<button class="btn btn-xs" data-view-essay="${idx}">${lang === 'vi' ? 'Xem bài viết' : 'View Essay'}</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      ` : `<div class="empty-state">${lang === 'vi' ? 'Chưa có lịch sử luyện tập. Hãy bắt đầu 1 bài Reading, Listening, Writing hoặc Speaking!' : 'No practice sessions yet. Complete any test to see your analytics here.'}</div>`}
    </div>
  `;

  container.querySelectorAll('[data-view-essay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = attempts[Number(btn.dataset.viewEssay)];
      openModal({
        title: a.title,
        maxWidth: '720px',
        bodyHtml: `<div style="white-space:pre-line;line-height:1.8;font-size:14.5px;">${escapeHtml((a.details?.essays || []).join('\n\n---\n\n'))}</div>`
      });
    });
  });
}

export function renderSettingsView(container, onRefresh) {
  const lang = getLang();
  const state = getState();

  container.innerHTML = `
    <div style="margin-bottom:18px;">
      <h1 style="margin:0 0 4px;font-size:24px;font-weight:800;">${t('navSettings')}</h1>
      <p style="margin:0;color:var(--text-secondary);">
        ${lang === 'vi' ? 'Tùy chỉnh giao diện làm bài, sao lưu tiến độ JSON và cấu hình khóa AI cá nhân (tùy chọn).' : 'Configure practice preferences, backup/restore your study data, and set an optional personal AI key.'}
      </p>
    </div>

    <div class="cards-grid-2">
      <!-- Practice Preferences & Backup -->
      <div class="card" style="display:flex;flex-direction:column;gap:14px;">
        <h3 style="margin:0;">${lang === 'vi' ? 'Tùy chọn luyện tập & Sao lưu' : 'Preferences & Data Backup'}</h3>
        <div>
          <label style="display:block;font-size:13px;font-weight:700;margin-bottom:6px;">
            ${lang === 'vi' ? 'Giao diện mặc định cho Reading' : 'Default Reading Interface'}
          </label>
          <select class="select-field" id="set-practice-mode" style="width:100%;">
            <option value="" ${!state.defaultPracticeMode ? 'selected' : ''}>${lang === 'vi' ? 'Luôn hỏi trước khi vào phòng' : 'Always ask before starting'}</option>
            <option value="exam" ${state.defaultPracticeMode === 'exam' ? 'selected' : ''}>${t('modeExamTitle')}</option>
            <option value="practice" ${state.defaultPracticeMode === 'practice' ? 'selected' : ''}>${t('modePracticeTitle')}</option>
          </select>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--border);">
          <button class="btn btn-sm" id="set-export-btn">
            <span class="material-symbols-rounded" style="font-size:17px;">download</span>
            ${t('exportBackup')}
          </button>
          <label class="btn btn-sm" style="cursor:pointer;">
            <span class="material-symbols-rounded" style="font-size:17px;">upload</span>
            ${t('importBackup')}
            <input type="file" id="set-import-file" accept=".json" hidden />
          </label>
          <button class="btn btn-sm" id="set-reset-btn" style="color:var(--danger);">
            <span class="material-symbols-rounded" style="font-size:17px;">delete_forever</span>
            ${lang === 'vi' ? 'Xóa tiến độ' : 'Reset Progress'}
          </button>
        </div>
      </div>

      <!-- Optional BYOK AI Grading -->
      <form class="card" id="set-ai-form" style="display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;display:flex;align-items:center;gap:8px;">
          <span class="material-symbols-rounded" style="color:var(--writing);">auto_awesome</span>
          ${lang === 'vi' ? 'Chấm Writing & Speaking bằng AI (BYOK)' : 'Optional BYOK AI Feedback'}
        </h3>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);">
          ${lang === 'vi'
            ? 'Không bắt buộc. Key chỉ lưu trong localStorage của trình duyệt bạn và gọi trực tiếp tới API của Gemini hoặc OpenAI.'
            : 'Optional. Your API key stays strictly in your own browser localStorage and calls Gemini or OpenAI directly.'}
        </p>

        <div>
          <label style="font-size:13px;font-weight:700;">Provider</label>
          <select class="select-field" name="provider" style="width:100%;">
            <option value="gemini" ${state.aiConfig.provider === 'gemini' ? 'selected' : ''}>Google Gemini (Recommended)</option>
            <option value="openai" ${state.aiConfig.provider === 'openai' ? 'selected' : ''}>OpenAI</option>
          </select>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Model</label>
          <input class="input-field" name="model" value="${escapeHtml(state.aiConfig.model || 'gemini-2.0-flash')}" placeholder="gemini-2.0-flash / gpt-4o-mini" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">API Key</label>
          <input class="input-field" type="password" name="apiKey" value="${escapeHtml(state.aiConfig.apiKey || '')}" placeholder="AIza... / sk-..." />
        </div>
        <button class="btn btn-primary btn-sm" type="submit" style="align-self:flex-start;">
          ${lang === 'vi' ? 'Lưu cấu hình AI' : 'Save AI Settings'}
        </button>
      </form>
    </div>
  `;

  container.querySelector('#set-practice-mode')?.addEventListener('change', (e) => {
    setDefaultPracticeMode(e.target.value || null);
    showToast(lang === 'vi' ? 'Đã lưu tùy chọn!' : 'Preference saved!', 'success');
  });

  container.querySelector('#set-export-btn')?.addEventListener('click', () => {
    const blob = new Blob([exportFullBackup()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hai-quach-ielts-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  });

  container.querySelector('#set-import-file')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      importFullBackup(txt);
      showToast(lang === 'vi' ? 'Khôi phục dữ liệu thành công!' : 'Backup imported!', 'success');
      onRefresh?.();
    } catch (err) {
      showToast('Invalid backup JSON: ' + err.message, 'danger');
    }
  });

  container.querySelector('#set-reset-btn')?.addEventListener('click', () => {
    if (!confirm(lang === 'vi' ? 'Xóa toàn bộ lịch sử điểm số và từ đã thuộc?' : 'Reset all progress and mastered words?')) return;
    resetAllProgress();
    showToast(lang === 'vi' ? 'Đã đặt lại tiến độ.' : 'Progress reset.', 'info');
    onRefresh?.();
  });

  container.querySelector('#set-ai-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    updateAiConfig({
      provider: String(fd.get('provider') || 'gemini'),
      model: String(fd.get('model') || 'gemini-2.0-flash').trim(),
      apiKey: String(fd.get('apiKey') || '').trim(),
    });
    showToast(lang === 'vi' ? 'Đã lưu cấu hình AI!' : 'AI settings saved!', 'success');
  });
}
