// URL Query-Parameter Router matching ielmate.com patterns:
// ?skill=speaking&part=1 | ?skill=speaking&view=paper | ?skill=reading | ?skill=listening | ?skill=writing&view=two-task
// ?page=dictation | ?page=vocab | ?page=mock | ?page=simulation | ?page=samples | ?page=analytics | ?page=studio | ?page=settings

const routeListeners = new Set();

export function getRoute() {
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page') || 'practice';
  const skill = params.get('skill') || 'speaking';
  const part = params.get('part') || '1';
  const view = params.get('view') || '';
  const testSet = params.get('testSet') || '';
  const topic = params.get('topic') || '';
  const sub = params.get('sub') || 'all';
  return { page, skill, part, view, testSet, topic, sub };
}

export function navigate(nextParams, { replace = false } = {}) {
  const current = new URLSearchParams(window.location.search);
  const params = new URLSearchParams();

  const merged = {
    page: current.get('page') || 'practice',
    skill: current.get('skill') || 'speaking',
    ...nextParams,
  };

  if (merged.page && merged.page !== 'practice') {
    params.set('page', merged.page);
    if (merged.sub) params.set('sub', merged.sub);
  } else {
    params.set('skill', merged.skill || 'speaking');
    if (merged.skill === 'speaking' || !merged.skill) {
      if (merged.view === 'paper') {
        params.set('view', 'paper');
      } else {
        params.set('part', String(merged.part || '1'));
      }
      if (merged.topic) params.set('topic', merged.topic);
    } else if (merged.skill === 'writing') {
      if (merged.view) params.set('view', merged.view);
    } else if (merged.skill === 'reading' || merged.skill === 'listening') {
      if (merged.testSet) params.set('testSet', merged.testSet);
      if (merged.sub && merged.sub !== 'all') params.set('sub', merged.sub);
    }
  }

  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  if (replace) {
    window.history.replaceState({}, '', nextUrl);
  } else {
    window.history.pushState({}, '', nextUrl);
  }
  emitRoute();
}

export function onRouteChange(fn) {
  routeListeners.add(fn);
  return () => routeListeners.delete(fn);
}

function emitRoute() {
  const route = getRoute();
  applySkillTheme(route.page === 'practice' ? route.skill : 'speaking');
  routeListeners.forEach((fn) => fn(route));
}

export function applySkillTheme(skill) {
  const root = document.documentElement;
  const map = {
    reading: ['var(--reading)', 'var(--reading-lip)', 'var(--reading-soft)', 'var(--reading-tint)'],
    listening: ['var(--listening)', 'var(--listening-lip)', 'var(--listening-soft)', 'var(--listening-tint)'],
    writing: ['var(--writing)', 'var(--writing-lip)', 'var(--writing-soft)', 'var(--writing-tint)'],
    speaking: ['var(--speaking)', 'var(--speaking-lip)', 'var(--speaking-soft)', 'var(--speaking-tint)'],
  };
  const [accent, lip, soft, tint] = map[skill] || map.speaking;
  root.style.setProperty('--skill-accent', accent);
  root.style.setProperty('--skill-accent-lip', lip);
  root.style.setProperty('--skill-accent-soft', soft);
  root.style.setProperty('--skill-accent-tint', tint);
}

window.addEventListener('popstate', emitRoute);
