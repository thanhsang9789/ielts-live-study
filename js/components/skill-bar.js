// Top 4-Skill Switcher Bar with live counts and skill-coded tactile pills

import { t } from '../i18n.js';
import { navigate } from '../router.js';
import { getMergedCounts } from '../utils/content-loader.js';
import { openMobileSidebar } from './sidebar.js';

export function renderTopbar(route, manifest) {
  const topbar = document.getElementById('topbar');
  if (!topbar || !manifest) return;

  const counts = getMergedCounts(manifest);
  const activeSkill = route.page === 'practice' ? route.skill : '';

  const skills = [
    { key: 'reading', label: t('skillReading'), count: counts.reading, icon: 'menu_book' },
    { key: 'listening', label: t('skillListening'), count: counts.listening, icon: 'headphones' },
    { key: 'writing', label: t('skillWriting'), count: counts.writing, icon: 'edit_note' },
    { key: 'speaking', label: t('skillSpeaking'), count: counts.speaking, icon: 'mic' },
  ];

  topbar.innerHTML = `
    <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">
      <span class="material-symbols-rounded">menu</span>
    </button>

    <div class="skill-tabs" role="tablist" aria-label="IELTS Skills">
      ${skills.map((s) => `
        <button
          class="skill-pill ${activeSkill === s.key ? 'active' : ''}"
          data-skill="${s.key}"
          role="tab"
          aria-selected="${activeSkill === s.key}"
        >
          <span class="skill-pill-icon">
            <span class="material-symbols-rounded" style="font-size:18px;">${s.icon}</span>
          </span>
          <span class="skill-pill-meta">
            <span class="skill-pill-name">${s.label}</span>
            <span class="skill-pill-count">${s.count} ${t('unitTests')}</span>
          </span>
        </button>
      `).join('')}
    </div>

    <div class="topbar-actions">
      <button class="btn btn-amber btn-sm" id="topbar-studio-btn">
        <span class="material-symbols-rounded" style="font-size:18px;">library_add</span>
        <span class="btn-label-hide-sm">${t('btnMyTests')}</span>
      </button>
    </div>
  `;

  topbar.querySelector('#mobile-menu-btn')?.addEventListener('click', openMobileSidebar);

  topbar.querySelectorAll('.skill-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const skill = btn.dataset.skill;
      if (skill === 'speaking') {
        navigate({ page: 'practice', skill: 'speaking', part: '1', view: '' });
      } else {
        navigate({ page: 'practice', skill, view: '', testSet: '', sub: 'all' });
      }
    });
  });

  topbar.querySelector('#topbar-studio-btn')?.addEventListener('click', () => {
    navigate({ page: 'studio' });
  });
}
