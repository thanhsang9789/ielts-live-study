// Writing Catalog: Single Task vs Two-Task (60m), Year/Type/Topic Filters & Chart Thumbnails

import { t, getLang } from '../i18n.js';
import { navigate } from '../router.js';
import { getState, getCompletion } from '../store.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml } from '../components/modal.js';
import { openWritingRunner } from './writing-runner.js';

let searchTerm = '';
let statusFilter = 'all';
let taskFilter = 'all';
let yearFilter = 'all';
let typeFilter = 'all';
let topicFilter = 'all';

export function renderWritingCatalog(container, route, manifest, onRefresh) {
  const lang = getLang();
  const isTwoTask = route.view === 'two-task';
  const custom = getState().customAssets;

  const singleItems = [
    ...(custom.writingTask1 || []).map((x) => ({ ...x, isCustom: true })),
    ...(custom.writingTask2 || []).map((x) => ({ ...x, isCustom: true })),
    ...(manifest.writing.task1 || []),
    ...(manifest.writing.task2 || []),
  ];
  const twoTaskItems = manifest.writing.twoTask || [];

  const years = [...new Set(singleItems.map((x) => String(x.year)).filter(Boolean))].sort().reverse();
  const types = [...new Set(singleItems.map((x) => x.essayType).filter(Boolean))];
  const topics = [...new Set(singleItems.map((x) => x.topic).filter(Boolean))];

  const filteredSingle = singleItems.filter((item) => {
    if (searchTerm && !`${item.title} ${item.topic} ${item.essayType}`.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    const comp = getCompletion(item.id);
    if (statusFilter === 'done' && !comp) return false;
    if (statusFilter === 'todo' && comp) return false;
    if (taskFilter !== 'all' && String(item.task) !== taskFilter) return false;
    if (yearFilter !== 'all' && String(item.year) !== yearFilter) return false;
    if (typeFilter !== 'all' && item.essayType !== typeFilter) return false;
    if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
    return true;
  });

  container.innerHTML = `
    <div class="toolbar-row">
      <div class="segmented">
        <button class="segmented-btn ${!isTwoTask ? 'active' : ''}" id="wr-mode-single">${t('singleTask')}</button>
        <button class="segmented-btn ${isTwoTask ? 'active' : ''}" id="wr-mode-two">${t('twoTask')}</button>
      </div>

      ${!isTwoTask ? `
        <div class="input-search-wrap" style="flex:1;min-width:190px;max-width:290px;">
          <span class="material-symbols-rounded">search</span>
          <input type="text" class="input-field" id="wr-search" value="${escapeHtml(searchTerm)}" placeholder="${t('searchTestPlaceholder')}" />
        </div>
      ` : ''}
    </div>

    ${!isTwoTask ? `
      <div class="toolbar-row" style="margin-top:-6px;">
        <select class="select-field" id="wr-status">
          <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>${t('allStatus')}</option>
          <option value="todo" ${statusFilter === 'todo' ? 'selected' : ''}>${t('notDone')}</option>
          <option value="done" ${statusFilter === 'done' ? 'selected' : ''}>${t('done')}</option>
        </select>
        <select class="select-field" id="wr-task">
          <option value="all" ${taskFilter === 'all' ? 'selected' : ''}>${t('allTasks')}</option>
          <option value="1" ${taskFilter === '1' ? 'selected' : ''}>Task 1 (20m)</option>
          <option value="2" ${taskFilter === '2' ? 'selected' : ''}>Task 2 (40m)</option>
        </select>
        <select class="select-field" id="wr-year">
          <option value="all" ${yearFilter === 'all' ? 'selected' : ''}>${t('allYears')}</option>
          ${years.map((y) => `<option value="${y}" ${yearFilter === y ? 'selected' : ''}>${y}</option>`).join('')}
        </select>
        <select class="select-field" id="wr-type">
          <option value="all" ${typeFilter === 'all' ? 'selected' : ''}>${t('allTypes')}</option>
          ${types.map((tp) => `<option value="${escapeHtml(tp)}" ${typeFilter === tp ? 'selected' : ''}>${escapeHtml(tp)}</option>`).join('')}
        </select>
        <select class="select-field" id="wr-topic">
          <option value="all" ${topicFilter === 'all' ? 'selected' : ''}>${t('allTopics')}</option>
          ${topics.map((tp) => `<option value="${escapeHtml(tp)}" ${topicFilter === tp ? 'selected' : ''}>${escapeHtml(tp)}</option>`).join('')}
        </select>
      </div>

      <div class="cards-grid-3">
        <div class="card-dashed" id="wr-add-custom">
          <span class="material-symbols-rounded" style="font-size:32px;color:var(--writing);">edit_square</span>
          <strong>${lang === 'vi' ? 'Thêm đề Writing của bạn' : 'Add Your Own Writing Prompt'}</strong>
          <span style="font-size:13px;">${lang === 'vi' ? 'Dán đề Task 1/2 + tải ảnh biểu đồ lên để luyện' : 'Paste Task 1/2 prompt + upload chart image'}</span>
        </div>

        ${filteredSingle.map((item, idx) => {
          const comp = getCompletion(item.id);
          return `
            <div class="card test-card">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
                  <span class="badge badge-amber">Task ${item.task} · ${item.durationMinutes}m</span>
                  ${comp ? `<span class="badge badge-done">${t('done')}</span>` : `<span class="badge">${item.year || 2026}</span>`}
                </div>
                ${item.chartImage ? `<img class="test-card-thumb" src="${escapeHtml(item.chartImage)}" alt="${escapeHtml(item.title)}" loading="lazy" />` : ''}
                <h3 class="test-card-title" style="margin-top:${item.chartImage ? '10px' : '0'};">${escapeHtml(item.title)}</h3>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                  <span class="badge">${escapeHtml(item.essayType || '')}</span>
                  <span class="badge">${escapeHtml(item.topic || '')}</span>
                </div>
              </div>

              <div class="test-card-footer">
                <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">${item.minWords || (item.task === 1 ? 150 : 250)}+ ${lang === 'vi' ? 'từ' : 'words'}</span>
                <button class="btn btn-skill btn-sm" data-wr-single="${idx}">
                  <span class="material-symbols-rounded" style="font-size:17px;">edit_note</span>
                  ${t('doTestBtn')}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="cards-grid-3">
        ${twoTaskItems.map((item, idx) => {
          const comp = getCompletion(item.id);
          return `
            <div class="card test-card">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <span class="badge badge-brand">Full Writing · 60m</span>
                  ${comp ? `<span class="badge badge-done">${t('done')}</span>` : `<span class="badge">${item.year || 2026}</span>`}
                </div>
                <h3 class="test-card-title">${escapeHtml(item.title)}</h3>
                <p class="test-card-desc">
                  <strong>Task 1:</strong> ${escapeHtml(item.task1Title)}<br/>
                  <strong>Task 2:</strong> ${escapeHtml(item.task2Title)}
                </p>
              </div>
              <div class="test-card-footer">
                <span class="badge">150 + 250 words</span>
                <button class="btn btn-skill btn-sm" data-wr-two="${idx}">
                  <span class="material-symbols-rounded" style="font-size:17px;">play_arrow</span>
                  ${t('startBtn')}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;

  container.querySelector('#wr-mode-single')?.addEventListener('click', () => {
    navigate({ page: 'practice', skill: 'writing', view: '' });
  });
  container.querySelector('#wr-mode-two')?.addEventListener('click', () => {
    navigate({ page: 'practice', skill: 'writing', view: 'two-task' });
  });

  container.querySelector('#wr-search')?.addEventListener('input', (e) => { searchTerm = e.target.value; renderWritingCatalog(container, route, manifest, onRefresh); });
  container.querySelector('#wr-status')?.addEventListener('change', (e) => { statusFilter = e.target.value; renderWritingCatalog(container, route, manifest, onRefresh); });
  container.querySelector('#wr-task')?.addEventListener('change', (e) => { taskFilter = e.target.value; renderWritingCatalog(container, route, manifest, onRefresh); });
  container.querySelector('#wr-year')?.addEventListener('change', (e) => { yearFilter = e.target.value; renderWritingCatalog(container, route, manifest, onRefresh); });
  container.querySelector('#wr-type')?.addEventListener('change', (e) => { typeFilter = e.target.value; renderWritingCatalog(container, route, manifest, onRefresh); });
  container.querySelector('#wr-topic')?.addEventListener('change', (e) => { topicFilter = e.target.value; renderWritingCatalog(container, route, manifest, onRefresh); });

  container.querySelector('#wr-add-custom')?.addEventListener('click', () => navigate({ page: 'studio' }));

  container.querySelectorAll('[data-wr-single]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const meta = filteredSingle[Number(btn.dataset.wrSingle)];
      const data = meta.isCustom ? meta : await loadJson(meta.file);
      openWritingRunner({ mode: 'single', tasks: [data], title: data.title, itemId: data.id, durationMinutes: data.durationMinutes, onFinish: onRefresh });
    });
  });

  container.querySelectorAll('[data-wr-two]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const meta = twoTaskItems[Number(btn.dataset.wrTwo)];
      const data = await loadJson(meta.file);
      openWritingRunner({
        mode: 'two-task',
        tasks: [data.task1, data.task2],
        title: data.title,
        itemId: data.id,
        durationMinutes: data.durationMinutes || 60,
        onFinish: onRefresh
      });
    });
  });
}
