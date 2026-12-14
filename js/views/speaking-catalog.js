// Speaking Catalog: Two-Pane Topic Bank (Part 1, 2, 3) + 3-Column Full Mock Papers ("Theo đề")

import { t, getLang } from '../i18n.js';
import { navigate } from '../router.js';
import { getState, isCompleted } from '../store.js';
import { loadJson } from '../utils/content-loader.js';
import { escapeHtml } from '../components/modal.js';
import { openSpeakingRunner } from './speaking-runner.js';

let searchTerm = '';
let selectedCycle = 'ALL';
let selectedTopicId = null;

export async function renderSpeakingCatalog(container, route, manifest, onRefresh) {
  const lang = getLang();
  const isPaperView = route.view === 'paper';
  const activePart = Number(route.part || 1);
  const custom = getState().customAssets;

  // Build topic list for current part
  let items = [];
  if (isPaperView) {
    items = manifest.speaking.papers || [];
  } else if (activePart === 1) {
    items = [
      ...custom.speakingPart1.map((c) => ({ ...c, isCustom: true, questionCount: (c.questions || []).length })),
      ...(manifest.speaking.part1 || []),
    ];
  } else if (activePart === 2) {
    items = [
      ...custom.speakingPart2.map((c) => ({ ...c, isCustom: true, linkedPart3Count: (c.part3FollowUps || []).length })),
      ...(manifest.speaking.part2 || []),
    ];
  } else {
    items = manifest.speaking.part3 || [];
  }

  const cycles = [...new Set(items.map((x) => x.cycle).filter(Boolean))];
  const filtered = items.filter((item) => {
    const matchCycle = selectedCycle === 'ALL' || item.cycle === selectedCycle;
    const label = (item.topic || item.title || '').toLowerCase();
    const matchSearch = !searchTerm || label.includes(searchTerm.toLowerCase());
    return matchCycle && matchSearch;
  });

  if (!isPaperView) {
    if (route.topic && filtered.some((x) => x.id === route.topic)) {
      selectedTopicId = route.topic;
    } else if (!selectedTopicId || !filtered.some((x) => x.id === selectedTopicId)) {
      selectedTopicId = filtered[0]?.id || null;
    }
  }

  // Load full detail JSON for active topic
  let activeDetail = null;
  if (!isPaperView && selectedTopicId) {
    const entry = filtered.find((x) => x.id === selectedTopicId);
    if (entry) {
      activeDetail = entry.isCustom ? entry : await loadJson(entry.file);
    }
  }

  container.innerHTML = `
    <div class="toolbar-row">
      <div class="segmented" role="tablist">
        <button class="segmented-btn ${!isPaperView ? 'active' : ''}" id="sp-mode-topic">${t('byTopic')}</button>
        <button class="segmented-btn ${isPaperView ? 'active' : ''}" id="sp-mode-paper">${t('byPaper')}</button>
      </div>

      ${!isPaperView ? `
        <div class="part-tabs">
          ${[1, 2, 3].map((p) => `
            <button class="part-tab ${activePart === p ? 'active' : ''}" data-part="${p}">Part ${p}</button>
          `).join('')}
        </div>
      ` : ''}

      <div style="margin-left:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span style="font-size:13.5px;font-weight:700;color:var(--text-secondary);">${t('forecastCycle')}</span>
        <select class="select-field" id="sp-cycle-select">
          <option value="ALL" ${selectedCycle === 'ALL' ? 'selected' : ''}>${t('subAll')}</option>
          ${cycles.map((c) => `<option value="${escapeHtml(c)}" ${selectedCycle === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
        </select>
      </div>
    </div>

    ${isPaperView ? renderPapersGrid(filtered, lang) : renderTwoPaneTopics(filtered, activeDetail, activePart, lang)}
  `;

  // Event bindings
  container.querySelector('#sp-mode-topic')?.addEventListener('click', () => {
    navigate({ page: 'practice', skill: 'speaking', part: String(activePart), view: '' });
  });
  container.querySelector('#sp-mode-paper')?.addEventListener('click', () => {
    navigate({ page: 'practice', skill: 'speaking', view: 'paper' });
  });
  container.querySelectorAll('[data-part]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTopicId = null;
      navigate({ page: 'practice', skill: 'speaking', part: btn.dataset.part, view: '' });
    });
  });
  container.querySelector('#sp-cycle-select')?.addEventListener('change', (e) => {
    selectedCycle = e.target.value;
    renderSpeakingCatalog(container, route, manifest, onRefresh);
  });

  const searchInput = container.querySelector('#sp-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderSpeakingCatalog(container, route, manifest, onRefresh);
    });
  }

  // Topic clicks
  container.querySelectorAll('[data-topic-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTopicId = btn.dataset.topicId;
      renderSpeakingCatalog(container, route, manifest, onRefresh);
    });
  });

  // Start Speaking runner from Topic header or specific question
  container.querySelector('#sp-start-topic-btn')?.addEventListener('click', () => {
    if (!activeDetail) return;
    openSpeakingRunner({ mode: `part${activePart}`, data: activeDetail, startIndex: 0, onFinish: onRefresh });
  });

  container.querySelectorAll('[data-start-q]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!activeDetail) return;
      const idx = Number(card.dataset.startQ);
      openSpeakingRunner({ mode: `part${activePart}`, data: activeDetail, startIndex: idx, onFinish: onRefresh });
    });
  });

  // Start Full Paper
  container.querySelectorAll('[data-paper-file]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const paperData = await loadJson(btn.dataset.paperFile);
      openSpeakingRunner({ mode: 'paper', data: paperData, startIndex: 0, onFinish: onRefresh });
    });
  });
}

function renderTwoPaneTopics(topics, detail, activePart, lang) {
  return `
    <div class="speaking-split">
      <div class="topic-sidebar-panel">
        <div class="input-search-wrap">
          <span class="material-symbols-rounded">search</span>
          <input type="text" class="input-field" id="sp-search-input" value="${escapeHtml(searchTerm)}" placeholder="${t('searchTopicPlaceholder')}" />
        </div>

        <div class="topic-list">
          ${topics.length ? topics.map((item) => {
            const done = isCompleted(item.id);
            const isActive = item.id === detail?.id;
            return `
              <button class="topic-list-item ${isActive ? 'active' : ''}" data-topic-id="${escapeHtml(item.id)}">
                <span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.topic)}</span>
                ${done ? `<span class="material-symbols-rounded" style="font-size:17px;color:var(--success);">check_circle</span>` : ''}
              </button>
            `;
          }).join('') : `<div class="empty-state" style="padding:20px;">${lang === 'vi' ? 'Không tìm thấy chủ đề.' : 'No matching topics.'}</div>`}
        </div>
      </div>

      <div class="topic-detail-panel">
        ${detail ? renderTopicDetail(detail, activePart, lang) : `<div class="empty-state">${lang === 'vi' ? 'Chọn một chủ đề bên trái để bắt đầu luyện Speaking.' : 'Select a topic on the left to start practicing.'}</div>`}
      </div>
    </div>
  `;
}

function renderTopicDetail(detail, activePart, lang) {
  const done = isCompleted(detail.id);
  const statusBadge = done
    ? `<span class="badge badge-done"><span class="material-symbols-rounded" style="font-size:15px;">check_circle</span> ${t('done')}</span>`
    : `<span class="badge">${t('notDone')}</span>`;

  if (activePart === 2) {
    return `
      <div class="topic-detail-header">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-brand">Cue Card · Part 2</span>
            <span class="badge">${escapeHtml(detail.cycle || 'Q3-2026')}</span>
            ${statusBadge}
          </div>
          <h2 class="topic-detail-title" style="margin-top:10px;">${escapeHtml(detail.topic)}</h2>
        </div>
        <button class="btn btn-primary" id="sp-start-topic-btn">
          <span class="material-symbols-rounded" style="font-size:19px;">play_arrow</span>
          ${t('startBtn')}
        </button>
      </div>

      <div class="card" style="background:var(--bg-canvas);margin-bottom:18px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <span class="badge badge-amber"><span class="material-symbols-rounded" style="font-size:15px;">schedule</span> ${t('prepTime')}</span>
          <span class="badge badge-accent"><span class="material-symbols-rounded" style="font-size:15px;">mic</span> ${t('talkTime')}</span>
        </div>
        <p style="font-weight:700;margin:0 0 8px;">You should say:</p>
        <ul style="margin:0;padding-left:20px;line-height:1.9;">
          ${(detail.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>

      ${(detail.part3FollowUps || []).length ? `
        <div style="margin-top:20px;">
          <h3 style="font-size:16px;font-weight:800;margin:0 0 12px;display:flex;align-items:center;gap:8px;">
            <span class="material-symbols-rounded" style="color:var(--speaking);">forum</span>
            ${t('linkedPart3')} (${detail.part3FollowUps.length} ${lang === 'vi' ? 'câu' : 'questions'})
          </h3>
          <div class="question-card-list">
            ${detail.part3FollowUps.map((q, idx) => `
              <button class="question-card" data-start-q="${idx + 1}" title="${lang === 'vi' ? 'Luyện từ câu này' : 'Practice from this question'}">
                <span class="q-num-circle">${idx + 1}</span>
                <div class="q-card-body">
                  <p class="q-card-text">${escapeHtml(q.text)}</p>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }

  return `
    <div class="topic-detail-header">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <h2 class="topic-detail-title">${escapeHtml(detail.topic)}</h2>
        ${statusBadge}
        ${detail.isCustom ? `<span class="badge badge-amber">Custom</span>` : ''}
      </div>
      <button class="btn btn-primary" id="sp-start-topic-btn">
        <span class="material-symbols-rounded" style="font-size:19px;">play_arrow</span>
        ${t('startBtn')}
      </button>
    </div>

    <div class="question-card-list">
      ${(detail.questions || []).map((q, idx) => `
        <button class="question-card" data-start-q="${idx}" title="${lang === 'vi' ? 'Luyện từ câu này' : 'Practice from this question'}">
          <span class="q-num-circle">${idx + 1}</span>
          <div class="q-card-body">
            <p class="q-card-text">${escapeHtml(q.text)}</p>
            ${(q.vocab || []).length ? `
              <div class="q-card-meta">
                ${q.vocab.map((v) => `<span class="badge" style="font-size:11.5px;">${escapeHtml(v)}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <span class="material-symbols-rounded" style="color:var(--text-muted);font-size:19px;">chevron_right</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderPapersGrid(papers, lang) {
  return `
    <div class="toolbar-row" style="margin-top:-6px;">
      <div class="input-search-wrap" style="max-width:320px;flex:1;">
        <span class="material-symbols-rounded">search</span>
        <input type="text" class="input-field" id="sp-search-input" value="${escapeHtml(searchTerm)}" placeholder="${t('searchTestPlaceholder')}" />
      </div>
    </div>

    <div class="cards-grid-3">
      ${papers.map((p) => {
        const done = isCompleted(p.id);
        return `
          <div class="card test-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
                <span class="badge badge-accent">${escapeHtml(p.cycle || 'Q3-2026')}</span>
                ${done ? `<span class="badge badge-done">${t('done')}</span>` : `<span class="badge">${t('notDone')}</span>`}
              </div>
              <h3 class="test-card-title">${escapeHtml(p.title)}</h3>
              <p class="test-card-desc">
                <strong>Part 1:</strong> ${escapeHtml(p.part1Topic)}<br/>
                <strong>Part 2 &amp; 3:</strong> ${escapeHtml(p.part2Topic)}
              </p>
            </div>
            <div class="test-card-footer">
              <span class="badge">${escapeHtml(p.difficulty || 'Band 6.5–8.0')}</span>
              <button class="btn btn-skill btn-sm" data-paper-file="${escapeHtml(p.file)}">
                <span class="material-symbols-rounded" style="font-size:17px;">mic</span>
                ${t('doTestBtn')}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
