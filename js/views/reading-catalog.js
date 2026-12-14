// Reading Catalog: Search, Status/Passage/Question-Type Filters, Test-Set Chips & Passage Cards

import { t, getLang } from '../i18n.js';
import { navigate } from '../router.js';
import { getState, getCompletion } from '../store.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml } from '../components/modal.js';
import { openReadingRunner } from './reading-runner.js';

let searchTerm = '';
let statusFilter = 'all';
let passageFilter = 'all';
let typeFilter = 'all';
let activeSet = 'ALL';

export function renderReadingCatalog(container, route, manifest, onRefresh) {
  const lang = getLang();
  const custom = getState().customAssets.reading || [];

  // Flatten manifest reading sets into playable cards (Full Tests + Individual Passages)
  const manifestCards = [];
  for (const s of manifest.reading || []) {
    manifestCards.push({
      id: s.id,
      kind: 'full',
      set: s.set,
      category: 'starter',
      title: s.title,
      subtitle: `${s.passages.length} Passages · ${s.totalQuestions} Qs`,
      durationMinutes: s.durationMinutes,
      questionTypes: s.questionTypes || [],
      file: s.file,
      passageNumber: null,
    });
    for (const p of s.passages || []) {
      manifestCards.push({
        id: p.id,
        kind: 'passage',
        set: s.set,
        category: 'starter',
        title: `Passage ${p.number}: ${p.title}`,
        subtitle: `${s.set} · Q${p.questionRange}`,
        durationMinutes: p.durationMinutes || 20,
        questionTypes: p.questionTypes || [],
        file: s.file,
        passageNumber: p.number,
      });
    }
  }

  const customCards = custom.map((c) => ({
    id: c.id,
    kind: 'passage',
    set: c.set || 'Custom Pack',
    category: 'custom',
    title: c.title,
    subtitle: `Custom · ${(c.passages?.[0]?.questionRange || 'Custom Qs')}`,
    durationMinutes: c.durationMinutes || 20,
    questionTypes: c.questionTypes || ['Custom'],
    customData: c,
    passageNumber: 1,
  }));

  const allCards = [...customCards, ...manifestCards];
  const setNames = [...new Set(allCards.map((c) => c.set))];
  const allTypes = [...new Set(allCards.flatMap((c) => c.questionTypes))];

  const filtered = allCards.filter((c) => {
    if (route.sub === 'starter' && c.category !== 'starter') return false;
    if (route.sub === 'custom' && c.category !== 'custom') return false;
    if (activeSet !== 'ALL' && c.set !== activeSet) return false;
    if (searchTerm && !`${c.title} ${c.subtitle}`.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    const comp = getCompletion(c.id);
    if (statusFilter === 'done' && !comp) return false;
    if (statusFilter === 'todo' && comp) return false;
    if (passageFilter === 'full' && c.kind !== 'full') return false;
    if (['1', '2', '3'].includes(passageFilter) && String(c.passageNumber) !== passageFilter) return false;
    if (typeFilter !== 'all' && !c.questionTypes.includes(typeFilter)) return false;
    return true;
  });

  container.innerHTML = `
    <div class="toolbar-row">
      <div class="input-search-wrap" style="flex:1;min-width:210px;max-width:340px;">
        <span class="material-symbols-rounded">search</span>
        <input type="text" class="input-field" id="rd-search" value="${escapeHtml(searchTerm)}" placeholder="${t('searchTestPlaceholder')}" />
      </div>

      <select class="select-field" id="rd-status">
        <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>${t('allStatus')}</option>
        <option value="todo" ${statusFilter === 'todo' ? 'selected' : ''}>${t('notDone')}</option>
        <option value="done" ${statusFilter === 'done' ? 'selected' : ''}>${t('done')}</option>
      </select>

      <select class="select-field" id="rd-passage">
        <option value="all" ${passageFilter === 'all' ? 'selected' : ''}>${t('allPassages')}</option>
        <option value="full" ${passageFilter === 'full' ? 'selected' : ''}>Full Test (60m)</option>
        <option value="1" ${passageFilter === '1' ? 'selected' : ''}>Passage 1</option>
        <option value="2" ${passageFilter === '2' ? 'selected' : ''}>Passage 2</option>
        <option value="3" ${passageFilter === '3' ? 'selected' : ''}>Passage 3</option>
      </select>

      <select class="select-field" id="rd-type">
        <option value="all" ${typeFilter === 'all' ? 'selected' : ''}>${t('allTypes')}</option>
        ${allTypes.map((tp) => `<option value="${escapeHtml(tp)}" ${typeFilter === tp ? 'selected' : ''}>${escapeHtml(tp)}</option>`).join('')}
      </select>
    </div>

    <div class="chip-strip">
      <button class="chip ${activeSet === 'ALL' ? 'active' : ''}" data-set="ALL">${t('subAll')} (${allCards.length})</button>
      ${setNames.map((name) => `
        <button class="chip ${activeSet === name ? 'active' : ''}" data-set="${escapeHtml(name)}">${escapeHtml(name)}</button>
      `).join('')}
    </div>

    <div class="cards-grid-3">
      <div class="card-dashed" id="rd-add-custom">
        <span class="material-symbols-rounded" style="font-size:32px;color:var(--reading);">add_circle</span>
        <strong>${lang === 'vi' ? 'Thêm đề Reading của bạn' : 'Add Your Own Reading Test'}</strong>
        <span style="font-size:13px;">${lang === 'vi' ? 'Tạo bài đọc mới hoặc dán JSON trực tiếp' : 'Create a passage or import JSON'}</span>
      </div>

      ${filtered.map((card, idx) => {
        const comp = getCompletion(card.id);
        return `
          <div class="card test-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
                <span class="badge ${card.kind === 'full' ? 'badge-brand' : 'badge-accent'}">
                  ${card.kind === 'full' ? 'Full Test' : `Passage ${card.passageNumber}`} · ${card.durationMinutes}m
                </span>
                ${comp
                  ? `<span class="badge badge-done">Band ${comp.band ?? '—'} (${comp.score}/${comp.total})</span>`
                  : `<span class="badge">${t('notDone')}</span>`}
              </div>
              <h3 class="test-card-title">${escapeHtml(card.title)}</h3>
              <p class="test-card-desc">${escapeHtml(card.subtitle)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:10px;">
                ${card.questionTypes.slice(0, 3).map((tp) => `<span class="badge" style="font-size:11px;">${escapeHtml(tp)}</span>`).join('')}
              </div>
            </div>

            <div class="test-card-footer">
              <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">${escapeHtml(card.set)}</span>
              <button class="btn btn-skill btn-sm" data-launch-idx="${idx}">
                <span class="material-symbols-rounded" style="font-size:17px;">play_arrow</span>
                ${t('doTestBtn')}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelector('#rd-search')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderReadingCatalog(container, route, manifest, onRefresh);
  });
  container.querySelector('#rd-status')?.addEventListener('change', (e) => {
    statusFilter = e.target.value;
    renderReadingCatalog(container, route, manifest, onRefresh);
  });
  container.querySelector('#rd-passage')?.addEventListener('change', (e) => {
    passageFilter = e.target.value;
    renderReadingCatalog(container, route, manifest, onRefresh);
  });
  container.querySelector('#rd-type')?.addEventListener('change', (e) => {
    typeFilter = e.target.value;
    renderReadingCatalog(container, route, manifest, onRefresh);
  });
  container.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSet = btn.dataset.set;
      renderReadingCatalog(container, route, manifest, onRefresh);
    });
  });
  container.querySelector('#rd-add-custom')?.addEventListener('click', () => {
    navigate({ page: 'studio' });
  });

  container.querySelectorAll('[data-launch-idx]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const card = filtered[Number(btn.dataset.launchIdx)];
      const fullTest = card.customData || await loadJson(card.file);
      const passages = card.kind === 'full'
        ? fullTest.passages
        : fullTest.passages.filter((p) => p.number === card.passageNumber);
      openReadingRunner({
        itemId: card.id,
        title: card.title,
        durationMinutes: card.durationMinutes,
        passages,
        onFinish: onRefresh,
      });
    });
  });
}
