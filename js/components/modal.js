// Modal & Toast Utility

export function showToast(message, type = 'info', duration = 3200) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icon =
    type === 'success' ? 'check_circle' :
    type === 'warning' ? 'warning' :
    type === 'danger' ? 'error' : 'info';
  el.innerHTML = `<span class="material-symbols-rounded" style="font-size:19px;">${icon}</span><span>${escapeHtml(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-6px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, duration);
}

export function openModal({ title, bodyHtml, actionsHtml = '', onMount = null, maxWidth = '540px' }) {
  const root = document.getElementById('modal-root');
  root.hidden = false;
  root.innerHTML = `
    <div class="modal-box" style="max-width:${maxWidth};" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3 class="modal-title">${escapeHtml(title)}</h3>
        <button class="icon-square-btn" id="modal-close-x" aria-label="Close">
          <span class="material-symbols-rounded">close</span>
        </button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${actionsHtml ? `<div class="modal-actions">${actionsHtml}</div>` : ''}
    </div>
  `;

  const close = () => {
    root.hidden = true;
    root.innerHTML = '';
  };

  root.querySelector('#modal-close-x')?.addEventListener('click', close);
  root.onclick = (e) => {
    if (e.target === root) close();
  };

  onMount?.(root, close);
  return close;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
