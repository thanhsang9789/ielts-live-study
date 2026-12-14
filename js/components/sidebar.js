// Persistent Left Sidebar matching ielmate.com's layout & collapsible TÍNH NĂNG section

import { t, getLang, setLang } from '../i18n.js';
import { getState, toggleTheme } from '../store.js';
import { navigate } from '../router.js';

let featuresExpanded = true;

export function renderSidebar(route, onReRenderApp) {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (!sidebar) return;

  const { theme } = getState();
  const lang = getLang();
  const showSkillSubfilters = route.page === 'practice' && (route.skill === 'reading' || route.skill === 'listening');

  sidebar.innerHTML = `
    <div class="sidebar-brand" id="brand-home-btn" title="Hai Quach IELTS">
      <img src="./assets/icons/mascot.svg" alt="Hai Quach IELTS Mascot" />
      <div class="sidebar-brand-text">
        <span class="sidebar-brand-title">Hai Quach</span>
        <span class="sidebar-brand-sub">${t('brandSub')}</span>
      </div>
    </div>

    <div class="sidebar-scroll">
      <nav class="nav-list">
        <button class="nav-item ${route.page === 'practice' ? 'active' : ''}" data-nav="practice">
          <span class="material-symbols-rounded">menu_book</span>
          <span>${t('navPractice')}</span>
        </button>

        ${showSkillSubfilters ? `
          <div class="nav-sublist">
            <button class="nav-subitem ${route.sub === 'all' ? 'active' : ''}" data-sub="all">${t('subAll')}</button>
            <button class="nav-subitem ${route.sub === 'starter' ? 'active' : ''}" data-sub="starter">${t('subStarter')}</button>
            <button class="nav-subitem ${route.sub === 'custom' ? 'active' : ''}" data-sub="custom">${t('subCustom')}</button>
          </div>
        ` : ''}

        <button class="nav-item ${route.page === 'mock' ? 'active' : ''}" data-nav="mock">
          <span class="material-symbols-rounded">timer</span>
          <span>${t('navMock')}</span>
        </button>

        <button class="nav-item ${route.page === 'simulation' ? 'active' : ''}" data-nav="simulation">
          <span class="material-symbols-rounded">workspace_premium</span>
          <span>${t('navSimulation')}</span>
        </button>

        <button class="nav-item ${route.page === 'dictation' ? 'active' : ''}" data-nav="dictation">
          <span class="material-symbols-rounded">graphic_eq</span>
          <span>${t('navDictation')}</span>
        </button>
      </nav>

      <button class="nav-section-toggle ${featuresExpanded ? '' : 'collapsed'}" id="features-toggle">
        <span>${t('navFeatures')}</span>
        <span class="material-symbols-rounded chevron">expand_less</span>
      </button>

      <nav class="nav-list" id="features-list" ${featuresExpanded ? '' : 'hidden'}>
        <button class="nav-item ${route.page === 'analytics' ? 'active' : ''}" data-nav="analytics">
          <span class="material-symbols-rounded">monitoring</span>
          <span>${t('navAnalytics')}</span>
        </button>
        <button class="nav-item ${route.page === 'samples' ? 'active' : ''}" data-nav="samples">
          <span class="material-symbols-rounded">article</span>
          <span>${t('navSamples')}</span>
        </button>
        <button class="nav-item ${route.page === 'studio' ? 'active' : ''}" data-nav="studio">
          <span class="material-symbols-rounded">note_add</span>
          <span>${t('navStudio')}</span>
        </button>
        <button class="nav-item ${route.page === 'vocab' ? 'active' : ''}" data-nav="vocab">
          <span class="material-symbols-rounded">dictionary</span>
          <span>${t('navVocab')}</span>
        </button>
        <button class="nav-item ${route.page === 'settings' ? 'active' : ''}" data-nav="settings">
          <span class="material-symbols-rounded">tune</span>
          <span>${t('navSettings')}</span>
        </button>
      </nav>
    </div>

    <div class="sidebar-footer">
      <button class="btn btn-amber btn-sm" id="sidebar-studio-cta" style="width:100%;">
        <span class="material-symbols-rounded" style="font-size:18px;">add_circle</span>
        <span>${t('btnMyTests')}</span>
      </button>
      <div class="sidebar-utility-row">
        <select class="lang-select" id="lang-switcher" aria-label="Language">
          <option value="vi" ${lang === 'vi' ? 'selected' : ''}>Tiếng Việt</option>
          <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
        </select>
        <button class="icon-square-btn" id="theme-toggle-btn" title="${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}" aria-label="Toggle theme">
          <span class="material-symbols-rounded">${theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>
    </div>
  `;

  const closeMobile = () => {
    sidebar.classList.remove('open');
    if (backdrop) backdrop.hidden = true;
  };

  sidebar.querySelector('#brand-home-btn')?.addEventListener('click', () => {
    closeMobile();
    navigate({ page: 'practice', skill: 'speaking', part: '1', view: '' });
  });

  sidebar.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      closeMobile();
      if (target === 'practice') {
        navigate({ page: 'practice', skill: route.skill || 'speaking', part: route.part || '1' });
      } else {
        navigate({ page: target });
      }
    });
  });

  sidebar.querySelectorAll('[data-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobile();
      navigate({ page: 'practice', skill: route.skill, sub: btn.dataset.sub });
    });
  });

  sidebar.querySelector('#features-toggle')?.addEventListener('click', () => {
    featuresExpanded = !featuresExpanded;
    renderSidebar(route, onReRenderApp);
  });

  sidebar.querySelector('#sidebar-studio-cta')?.addEventListener('click', () => {
    closeMobile();
    navigate({ page: 'studio' });
  });

  sidebar.querySelector('#lang-switcher')?.addEventListener('change', (e) => {
    setLang(e.target.value);
    onReRenderApp?.();
  });

  sidebar.querySelector('#theme-toggle-btn')?.addEventListener('click', () => {
    toggleTheme();
    renderSidebar(route, onReRenderApp);
  });

  if (backdrop) {
    backdrop.onclick = closeMobile;
  }
}

export function openMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  sidebar?.classList.add('open');
  if (backdrop) backdrop.hidden = false;
}
