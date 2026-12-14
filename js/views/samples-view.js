// Writing Model Essays Library ("Bài mẫu · Writing")

import { getLang } from '../i18n.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml, openModal } from '../components/modal.js';
import { openWritingRunner } from './writing-runner.js';

let taskFilter = 'all';
let search = '';

export function renderSamplesView(container, manifest, onRefresh) {
  const lang = getLang();
  const items = [
    ...(manifest.writing.task1 || []),
    ...(manifest.writing.task2 || []),
  ];

  const filtered = items.filter((item) => {
    if (taskFilter !== 'all' && String(item.task) !== taskFilter) return false;
    if (search && !`${item.title} ${item.topic} ${item.essayType}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  container.innerHTML = `
    <div style="margin-bottom:16px;">
      <h1 style="margin:0 0 4px;font-size:24px;font-weight:800;">${lang === 'vi' ? 'Bài mẫu · Writing Band 8.0' : 'Writing Band 8.0 Model Essays'}</h1>
      <p style="margin:0;color:var(--text-secondary);">
        ${lang === 'vi' ? 'Tham khảo dàn ý song ngữ & bài mẫu Task 1, Task 2 chuẩn cấu trúc IELTS.' : 'Inspect Task 1 & Task 2 Band 8.0 model essays with bilingual outlines.'}
      </p>
    </div>

    <div class="toolbar-row">
      <div class="input-search-wrap" style="flex:1;max-width:340px;">
        <span class="material-symbols-rounded">search</span>
        <input class="input-field" id="sm-search" value="${escapeHtml(search)}" placeholder="${lang === 'vi' ? 'Tìm bài mẫu…' : 'Search essays…'}" />
      </div>
      <div class="segmented">
        <button class="segmented-btn ${taskFilter === 'all' ? 'active' : ''}" data-stask="all">${lang === 'vi' ? 'Tất cả' : 'All'}</button>
        <button class="segmented-btn ${taskFilter === '1' ? 'active' : ''}" data-stask="1">Task 1</button>
        <button class="segmented-btn ${taskFilter === '2' ? 'active' : ''}" data-stask="2">Task 2</button>
      </div>
    </div>

    <div class="cards-grid-3">
      ${filtered.map((item) => `
        <div class="card test-card">
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
              <span class="badge badge-amber">Task ${item.task}</span>
              <span class="badge badge-done">Band 8.0</span>
            </div>
            ${item.chartImage ? `<img class="test-card-thumb" src="${escapeHtml(item.chartImage)}" alt="" loading="lazy" />` : ''}
            <h3 class="test-card-title" style="margin-top:${item.chartImage ? '10px' : '0'};">${escapeHtml(item.title)}</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              <span class="badge">${escapeHtml(item.essayType)}</span>
              <span class="badge">${escapeHtml(item.topic)}</span>
            </div>
          </div>
          <div class="test-card-footer">
            <button class="btn btn-sm" data-read-sample="${escapeHtml(item.file)}">
              <span class="material-symbols-rounded" style="font-size:17px;">visibility</span>
              ${lang === 'vi' ? 'Đọc bài mẫu' : 'Read Sample'}
            </button>
            <button class="btn btn-primary btn-sm" data-practice-sample="${escapeHtml(item.file)}">
              ${lang === 'vi' ? 'Luyện viết' : 'Practice'}
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  container.querySelector('#sm-search')?.addEventListener('input', (e) => {
    search = e.target.value;
    renderSamplesView(container, manifest, onRefresh);
  });
  container.querySelectorAll('[data-stask]').forEach((btn) => {
    btn.addEventListener('click', () => {
      taskFilter = btn.dataset.stask;
      renderSamplesView(container, manifest, onRefresh);
    });
  });

  container.querySelectorAll('[data-read-sample]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const data = await loadJson(btn.dataset.readSample);
      const sample = data.samples?.[0];
      openModal({
        title: `Task ${data.task} · ${data.title}`,
        maxWidth: '760px',
        bodyHtml: `
          <p style="font-weight:600;background:var(--bg-canvas);padding:12px;border-radius:10px;margin:0 0 14px;">${escapeHtml(data.prompt)}</p>
          ${data.chartImage ? `<img src="${escapeHtml(data.chartImage)}" style="width:100%;max-height:290px;object-fit:contain;background:#fff;border-radius:10px;border:1px solid var(--border);margin-bottom:14px;" />` : ''}
          ${sample ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="badge badge-done">Model Essay · Band ${sample.band}</span>
              <span class="badge">${sample.wordCount} words</span>
            </div>
            <div style="white-space:pre-line;line-height:1.8;font-size:15px;">${escapeHtml(sample.essay)}</div>
          ` : '<p>No sample attached yet.</p>'}
        `,
        actionsHtml: `<button class="btn btn-primary btn-sm" id="modal-launch-wr">${lang === 'vi' ? 'Mở phòng luyện viết đề này' : 'Practice This Prompt'}</button>`,
        onMount: (root, close) => {
          root.querySelector('#modal-launch-wr')?.addEventListener('click', () => {
            close();
            openWritingRunner({ mode: 'single', tasks: [data], title: data.title, itemId: data.id, durationMinutes: data.durationMinutes, onFinish: onRefresh });
          });
        }
      });
    });
  });

  container.querySelectorAll('[data-practice-sample]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const data = await loadJson(btn.dataset.practiceSample);
      openWritingRunner({ mode: 'single', tasks: [data], title: data.title, itemId: data.id, durationMinutes: data.durationMinutes, onFinish: onRefresh });
    });
  });
}
