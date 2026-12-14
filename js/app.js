// Hai Quach IELTS — Main Application Entrypoint

import { getState, setTheme } from './store.js';
import { getLang, setLang } from './i18n.js';
import { getRoute, onRouteChange, applySkillTheme } from './router.js';
import { loadManifest, loadAllVocabWords } from './utils/content-loader.js';
import { renderSidebar } from './components/sidebar.js';
import { renderTopbar } from './components/skill-bar.js';
import { initVocabBar, renderVocabBar } from './components/vocab-bar.js';
import { renderSpeakingCatalog } from './views/speaking-catalog.js';
import { renderReadingCatalog } from './views/reading-catalog.js';
import { renderListeningCatalog } from './views/listening-catalog.js';
import { renderWritingCatalog } from './views/writing-catalog.js';
import { renderDictationView } from './views/dictation-view.js';
import { renderVocabView } from './views/vocab-view.js';
import { renderSamplesView } from './views/samples-view.js';
import { renderMockView } from './views/mock-test-view.js';
import { renderAnalyticsView, renderSettingsView } from './views/analytics-view.js';
import { renderStudioView } from './views/studio-view.js';

let manifest = null;
let vocabWords = [];

async function renderCurrentView() {
  if (!manifest) return;
  const route = getRoute();
  applySkillTheme(route.page === 'practice' ? route.skill : 'speaking');

  renderSidebar(route, () => {
    renderCurrentView();
    renderVocabBar();
  });
  renderTopbar(route, manifest);

  const main = document.getElementById('main-content');
  if (!main) return;

  const refreshAll = async () => {
    vocabWords = await loadAllVocabWords(manifest);
    initVocabBar(vocabWords);
    await renderCurrentView();
  };

  if (route.page === 'practice') {
    if (route.skill === 'reading') {
      renderReadingCatalog(main, route, manifest, refreshAll);
    } else if (route.skill === 'listening') {
      renderListeningCatalog(main, route, manifest, refreshAll);
    } else if (route.skill === 'writing') {
      renderWritingCatalog(main, route, manifest, refreshAll);
    } else {
      await renderSpeakingCatalog(main, route, manifest, refreshAll);
    }
  } else if (route.page === 'dictation') {
    renderDictationView(main, manifest, refreshAll);
  } else if (route.page === 'vocab') {
    renderVocabView(main, vocabWords, refreshAll);
  } else if (route.page === 'samples') {
    renderSamplesView(main, manifest, refreshAll);
  } else if (route.page === 'mock' || route.page === 'simulation') {
    renderMockView(main, route, manifest, refreshAll);
  } else if (route.page === 'analytics') {
    renderAnalyticsView(main, vocabWords.length);
  } else if (route.page === 'studio') {
    renderStudioView(main, refreshAll);
  } else if (route.page === 'settings') {
    renderSettingsView(main, refreshAll);
  } else {
    await renderSpeakingCatalog(main, { ...route, page: 'practice', skill: 'speaking', part: '1' }, manifest, refreshAll);
  }
}

async function bootstrap() {
  // Restore persisted theme & language
  setTheme(getState().theme || 'light');
  setLang(getLang());

  try {
    manifest = await loadManifest();
    vocabWords = await loadAllVocabWords(manifest);
    initVocabBar(vocabWords);
    onRouteChange(() => {
      renderCurrentView();
    });
    await renderCurrentView();
  } catch (err) {
    console.error('Failed to bootstrap Hai Quach IELTS:', err);
    const main = document.getElementById('main-content');
    if (main) {
      main.innerHTML = `
        <div class="card" style="max-width:560px;margin:40px auto;text-align:center;">
          <h2 style="color:var(--danger);margin-top:0;">Could not load study content</h2>
          <p style="color:var(--text-secondary);">${err.message}</p>
          <p style="font-size:13px;color:var(--text-muted);">
            Make sure you are serving the site over HTTP (e.g. <code>python -m http.server 8080</code>) and have run <code>python scripts/build_manifest.py</code>.
          </p>
        </div>
      `;
    }
  }
}

bootstrap();
