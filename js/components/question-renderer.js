// Shared IELTS Question Engine (Reading & Listening)
// Supports: tfng, ynng, mcq, matching, completion (with {{n}} inline inputs)

import { checkAnswerMatch } from '../utils/band-calc.js';
import { escapeHtml } from './modal.js';

export function flattenQuestions(questionGroups) {
  const all = [];
  for (const g of questionGroups || []) {
    for (const item of g.items || []) {
      all.push({ ...item, groupType: g.type });
    }
  }
  return all;
}

export function renderQuestionGroups(container, questionGroups, { answers, submitted, showHints = false, onAnswer }) {
  container.innerHTML = (questionGroups || []).map((group, gIdx) => {
    let innerHtml = '';

    if (group.type === 'tfng' || group.type === 'ynng') {
      const choices = group.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
      innerHtml = group.items.map((item) => {
        const val = answers[item.number] || '';
        const isCorrect = submitted && checkAnswerMatch(val, item.answer);
        return `
          <div class="q-item" id="q-anchor-${item.number}">
            <div class="q-item-row">
              <span class="q-badge">${item.number}</span>
              <div style="flex:1;font-weight:600;">${escapeHtml(item.prompt)}</div>
            </div>
            <div class="q-options">
              ${choices.map((ch) => {
                let cls = 'q-option-label';
                if (submitted) {
                  if (checkAnswerMatch(ch, item.answer)) cls += ' correct';
                  else if (val === ch && !isCorrect) cls += ' wrong';
                } else if (val === ch) {
                  cls += ' selected';
                }
                return `
                  <label class="${cls}">
                    <input type="radio" name="q-${item.number}" value="${ch}" ${val === ch ? 'checked' : ''} ${submitted ? 'disabled' : ''} style="display:none;" />
                    <span>${ch}</span>
                  </label>
                `;
              }).join('')}
            </div>
            ${(submitted || showHints) && item.explanation ? `
              <div class="q-explanation">
                <strong>${submitted ? (isCorrect ? '✓ Đúng' : `✕ Đáp án: ${Array.isArray(item.answer) ? item.answer[0] : item.answer}`) : '💡 Gợi ý'}:</strong>
                ${escapeHtml(item.explanation)}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    } else if (group.type === 'mcq') {
      innerHtml = group.items.map((item) => {
        const val = answers[item.number] || '';
        const isCorrect = submitted && checkAnswerMatch(val, item.answer);
        return `
          <div class="q-item" id="q-anchor-${item.number}">
            <div class="q-item-row">
              <span class="q-badge">${item.number}</span>
              <div style="flex:1;font-weight:600;">${escapeHtml(item.prompt)}</div>
            </div>
            <div class="q-options" style="flex-direction:column;align-items:stretch;">
              ${(item.options || []).map((opt) => {
                const letter = opt.trim().charAt(0).toUpperCase();
                let cls = 'q-option-label';
                if (submitted) {
                  if (checkAnswerMatch(letter, item.answer)) cls += ' correct';
                  else if (val === letter && !isCorrect) cls += ' wrong';
                } else if (val === letter) {
                  cls += ' selected';
                }
                return `
                  <label class="${cls}">
                    <input type="radio" name="q-${item.number}" value="${letter}" ${val === letter ? 'checked' : ''} ${submitted ? 'disabled' : ''} style="accent-color:var(--skill-accent);" />
                    <span>${escapeHtml(opt)}</span>
                  </label>
                `;
              }).join('')}
            </div>
            ${(submitted || showHints) && item.explanation ? `
              <div class="q-explanation">
                <strong>${submitted ? (isCorrect ? '✓ Đúng' : `✕ Đáp án: ${item.answer}`) : '💡 Gợi ý'}:</strong>
                ${escapeHtml(item.explanation)}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    } else if (group.type === 'matching') {
      const optionsBox = (group.options || []).length
        ? `<div style="background:var(--bg-canvas);border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:14px;font-size:13.5px;">
            ${group.options.map((o) => `<div style="padding:2px 0;">${escapeHtml(o)}</div>`).join('')}
           </div>`
        : '';

      innerHtml = optionsBox + group.items.map((item) => {
        const val = answers[item.number] || '';
        const isCorrect = submitted && checkAnswerMatch(val, item.answer);
        const optKeys = (group.options || []).map((o) => o.split('.')[0].trim());
        return `
          <div class="q-item" id="q-anchor-${item.number}">
            <div class="q-item-row" style="align-items:center;justify-content:space-between;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:200px;">
                <span class="q-badge">${item.number}</span>
                <span style="font-weight:600;">${escapeHtml(item.prompt)}</span>
              </div>
              <select class="select-field" data-qnum="${item.number}" ${submitted ? 'disabled' : ''}
                style="min-width:110px;padding:6px 10px;${submitted ? (isCorrect ? 'border-color:var(--success);background:var(--success-soft);' : 'border-color:var(--danger);background:var(--danger-soft);') : ''}">
                <option value="">— Chọn —</option>
                ${optKeys.map((k) => `<option value="${escapeHtml(k)}" ${val === k ? 'selected' : ''}>${escapeHtml(k)}</option>`).join('')}
              </select>
            </div>
            ${(submitted || showHints) && item.explanation ? `
              <div class="q-explanation">
                <strong>${submitted ? (isCorrect ? '✓ Đúng' : `✕ Đáp án: ${item.answer}`) : '💡 Gợi ý'}:</strong>
                ${escapeHtml(item.explanation)}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    } else if (group.type === 'completion') {
      const itemMap = new Map(group.items.map((i) => [String(i.number), i]));
      const renderedTemplate = (group.template || '').replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
        const item = itemMap.get(numStr);
        const val = answers[Number(numStr)] || '';
        const isCorrect = submitted && item && checkAnswerMatch(val, item.answer);
        const cls = submitted
          ? `inline-gap-input ${isCorrect ? 'correct' : 'wrong'}`
          : 'inline-gap-input';
        const acceptedLabel = item ? (Array.isArray(item.answer) ? item.answer[0] : item.answer) : '';
        return `
          <span id="q-anchor-${numStr}" style="display:inline-flex;align-items:center;gap:3px;">
            <strong style="font-size:12px;color:var(--skill-accent);">(${numStr})</strong>
            <input type="text" class="${cls}" data-gap="${numStr}" value="${escapeHtml(val)}" placeholder="…" ${submitted ? 'disabled' : ''} autocomplete="off" />
            ${submitted && !isCorrect ? `<span class="badge badge-done" style="font-size:11.5px;">${escapeHtml(acceptedLabel)}</span>` : ''}
          </span>
        `;
      });

      const explanationsHtml = (submitted || showHints)
        ? `<div style="margin-top:14px;display:flex;flex-direction:column;gap:6px;">
            ${group.items.map((item) => {
              const ok = submitted && checkAnswerMatch(answers[item.number], item.answer);
              const ans = Array.isArray(item.answer) ? item.answer.join(' / ') : item.answer;
              return `<div class="q-explanation" style="margin-left:0;">
                <strong>Q${item.number} (${submitted ? (ok ? '✓' : '✕ ' + ans) : 'Gợi ý'}):</strong> ${escapeHtml(item.explanation || '')}
              </div>`;
            }).join('')}
           </div>`
        : '';

      innerHtml = `<div class="completion-body">${renderedTemplate}</div>${explanationsHtml}`;
    }

    return `
      <section class="q-group" data-group="${gIdx}">
        <div class="q-group-header">${escapeHtml(group.instruction || '')}</div>
        ${innerHtml}
      </section>
    `;
  }).join('');

  // Bind radio inputs
  container.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const qNum = Number(e.target.name.replace('q-', ''));
      onAnswer?.(qNum, e.target.value);
    });
  });

  // Bind matching selects
  container.querySelectorAll('select[data-qnum]').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      onAnswer?.(Number(e.target.dataset.qnum), e.target.value);
    });
  });

  // Bind inline completion inputs
  container.querySelectorAll('input[data-gap]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      onAnswer?.(Number(e.target.dataset.gap), e.target.value);
    });
  });
}
