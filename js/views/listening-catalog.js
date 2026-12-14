// Listening Catalog: Blue-Accented Section & Full Test Cards + Filters

import { t, getLang } from '../i18n.js';
import { navigate } from '../router.js';
import { getState, getCompletion } from '../store.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml } from '../components/modal.js';
import { openListeningRunner } from './listening-runner.js';

let searchTerm = '';
let statusFilter = 'all';
let sectionFilter = 'all';
let typeFilter = 'all';
let activeSet = 'ALL';

export function renderListeningCatalog(container, route, manifest, onRefresh) {
  const lang = getLang();
  const custom = getState().customAssets.listening || [];

  const manifestCards = [];
  for (const s of manifest.listening || []) {
    manifestCards.push({
      id: s.id,
      kind: 'full',
      set: s.set,
      category: 'starter',
      title: s.title,
      subtitle: `${s.sections.length} Sections · ${s.totalQuestions} Qs`,
      durationMinutes: s.durationMinutes || 40,
      questionTypes: s.questionTypes || [],
      file: s.file,
      sectionNumber: null,
    });
    for (const sec of s.sections || []) {
      manifestCards.push({
        id: sec.id,
        kind: 'section',
        set: s.set,
        category: 'starter',
        title: sec.title,
        subtitle: `${s.set} · Q${sec.questionRange}`,
        durationMinutes: sec.durationMinutes || 10,
        questionTypes: sec.questionTypes || [],
        file: s.file,
        sectionNumber: sec.number,
      });
    }
  }

  const customCards = custom.map((c) => ({
    id: c.id,
    kind: 'section',
    set: c.set || 'Custom Pack',
    category: 'custom',
    title: c.title,
    subtitle: 'Custom Listening',
    durationMinutes: c.durationMinutes || 10,
    questionTypes: c.questionTypes || ['Custom'],
    customData: c,
    sectionNumber: 1,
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
    if (sectionFilter === 'full' && c.kind !== 'full') return false;
    if (['1', '2', '3', '4'].includes(sectionFilter) && String(c.sectionNumber) !== sectionFilter) return false;
    if (typeFilter !== 'all' && !c.questionTypes.includes(typeFilter)) return false;
    return true;
  });

  container.innerHTML = `
    <div class="toolbar-row">
      <div class="input-search-wrap" style="flex:1;min-width:210px;max-width:340px;">
        <span class="material-symbols-rounded">search</span>
        <input type="text" class="input-field" id="ls-search" value="${escapeHtml(searchTerm)}" placeholder="${t('searchTestPlaceholder')}" />
      </div>

      <select class="select-field" id="ls-status">
        <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>${t('allStatus')}</option>
        <option value="todo" ${statusFilter === 'todo' ? 'selected' : ''}>${t('notDone')}</option>
        <option value="done" ${statusFilter === 'done' ? 'selected' : ''}>${t('done')}</option>
      </select>

      <select class="select-field" id="ls-section">
        <option value="all" ${sectionFilter === 'all' ? 'selected' : ''}>${t('allSections')}</option>
        <option value="full" ${sectionFilter === 'full' ? 'selected' : ''}>Full Test (40m)</option>
        <option value="1" ${sectionFilter === '1' ? 'selected' : ''}>Section 1</option>
        <option value="2" ${sectionFilter === '2' ? 'selected' : ''}>Section 2</option>
        <option value="3" ${sectionFilter === '3' ? 'selected' : ''}>Section 3</option>
        <option value="4" ${sectionFilter === '4' ? 'selected' : ''}>Section 4</option>
      </select>

      <select class="select-field" id="ls-type">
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
      <div class="card-dashed" id="ls-add-custom">
        <span class="material-symbols-rounded" style="font-size:32px;color:var(--listening);">headphones</span>
        <strong>${lang === 'vi' ? 'Thêm đề Listening của bạn' : 'Add Your Own Listening Test'}</strong>
        <span style="font-size:13px;">${lang === 'vi' ? 'Hỗ trợ file MP3 hoặc liên kết audio trực tiếp' : 'Supports local MP3 files or direct audio URLs'}</span>
      </div>

      ${filtered.map((card, idx) => {
        const comp = getCompletion(card.id);
        return `
          <div class="card test-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
                <span class="badge ${card.kind === 'full' ? 'badge-brand' : 'badge-accent'}">
                  ${card.kind === 'full' ? 'Full Test' : `Section ${card.sectionNumber}`} · ${card.durationMinutes}m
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
                <span class="material-symbols-rounded" style="font-size:17px;">headphones</span>
                ${t('doTestBtn')}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelector('#ls-search')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderListeningCatalog(container, route, manifest, onRefresh);
  });
  container.querySelector('#ls-status')?.addEventListener('change', (e) => {
    statusFilter = e.target.value;
    renderListeningCatalog(container, route, manifest, onRefresh);
  });
  container.querySelector('#ls-section')?.addEventListener('change', (e) => {
    sectionFilter = e.target.value;
    renderListeningCatalog(container, route, manifest, onRefresh);
  });
  container.querySelector('#ls-type')?.addEventListener('change', (e) => {
    typeFilter = e.target.value;
    renderListeningCatalog(container, route, manifest, onRefresh);
  });
  container.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSet = btn.dataset.set;
      renderListeningCatalog(container, route, manifest, onRefresh);
    });
  });
  container.querySelector('#ls-add-custom')?.addEventListener('click', () => {
    navigate({ page: 'studio' });
  });

  container.querySelectorAll('[data-launch-idx]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const card = filtered[Number(btn.dataset.launchIdx)];
      const fullTest = card.customData || await loadJson(card.file);
      const sections = card.kind === 'full'
        ? fullTest.sections
        : fullTest.sections.filter((s) => s.number === card.sectionNumber);
      openListeningRunner({
        itemId: card.id,
        title: card.title,
        durationMinutes: card.durationMinutes,
        sections,
        onFinish: onRefresh,
      });
    });
  });
}
