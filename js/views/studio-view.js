// "Đề của tôi" — In-Browser Asset Studio & JSON Exporter for All 4 Skills
// Lets the user create new Speaking, Writing (with chart image upload), Reading, or Listening tests,
// use them immediately in the app, AND export ready-to-commit JSON files into `content/`.

import { getLang } from '../i18n.js';
import { getState, saveCustomAsset, deleteCustomAsset } from '../store.js';
import { escapeHtml, showToast } from '../components/modal.js';

let activeStudioTab = 'speaking'; // 'speaking' | 'writing' | 'reading' | 'listening' | 'import'

function downloadJsonFile(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

export function renderStudioView(container, onRefresh) {
  const lang = getLang();
  const custom = getState().customAssets;

  container.innerHTML = `
    <div style="margin-bottom:18px;">
      <h1 style="margin:0 0 4px;font-size:24px;font-weight:800;">
        ${lang === 'vi' ? 'Đề của tôi — Asset Studio' : 'My Tests — Asset Studio'}
      </h1>
      <p style="margin:0;color:var(--text-secondary);">
        ${lang === 'vi'
          ? 'Tạo nhanh đề Speaking, Writing, Reading, Listening dùng ngay trên web — và tải file .json chuẩn để thả vào thư mục content/ đẩy lên GitHub!'
          : 'Create new Speaking, Writing, Reading, or Listening practice items immediately — and export schema-valid .json files to commit into content/ on GitHub.'}
      </p>
    </div>

    <div class="toolbar-row">
      <div class="segmented">
        <button class="segmented-btn ${activeStudioTab === 'speaking' ? 'active' : ''}" data-stab="speaking">Speaking</button>
        <button class="segmented-btn ${activeStudioTab === 'writing' ? 'active' : ''}" data-stab="writing">Writing</button>
        <button class="segmented-btn ${activeStudioTab === 'reading' ? 'active' : ''}" data-stab="reading">Reading</button>
        <button class="segmented-btn ${activeStudioTab === 'listening' ? 'active' : ''}" data-stab="listening">Listening</button>
        <button class="segmented-btn ${activeStudioTab === 'import' ? 'active' : ''}" data-stab="import">${lang === 'vi' ? 'Nhập JSON' : 'Import JSON'}</button>
      </div>
    </div>

    <div class="cards-grid-2" style="align-items:start;">
      <div class="card">
        ${renderCreatorForm(activeStudioTab, lang)}
      </div>

      <div class="card">
        <h3 style="margin:0 0 12px;">${lang === 'vi' ? 'Danh sách đề bạn đã thêm' : 'Your Custom Assets'}</h3>
        ${renderCustomList(custom, lang)}
        <div style="margin-top:16px;padding:12px;border-radius:10px;background:var(--bg-canvas);font-size:12.5px;color:var(--text-secondary);line-height:1.6;">
          <strong>${lang === 'vi' ? 'Cách đẩy đề lên GitHub vĩnh viễn:' : 'Publish permanently to GitHub:'}</strong><br/>
          1. ${lang === 'vi' ? 'Bấm nút tải .json bên cạnh đề bạn tạo.' : 'Click the .json export button next to any item.'}<br/>
          2. ${lang === 'vi' ? 'Đặt file vào đúng thư mục <code>content/speaking|reading|listening|writing/</code>.' : 'Drop the file into <code>content/speaking|reading|listening|writing/</code>.'}<br/>
          3. ${lang === 'vi' ? 'Push lên GitHub — GitHub Actions sẽ tự chạy <code>build_manifest.py</code> và cập nhật web sau ~20 giây!' : 'Push to GitHub — Actions auto-runs <code>build_manifest.py</code> and publishes live!'}
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-stab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStudioTab = btn.dataset.stab;
      renderStudioView(container, onRefresh);
    });
  });

  bindCreatorHandlers(container, lang, onRefresh);
}

function renderCreatorForm(tab, lang) {
  if (tab === 'speaking') {
    return `
      <form id="st-speaking-form" style="display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;">${lang === 'vi' ? 'Tạo chủ đề Speaking mới' : 'Create Speaking Topic'}</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div>
            <label style="font-size:13px;font-weight:700;">Part</label>
            <select class="select-field" name="part" style="width:100%;">
              <option value="1">Part 1 (Q&amp;A)</option>
              <option value="2">Part 2 (Cue Card)</option>
            </select>
          </div>
          <div>
            <label style="font-size:13px;font-weight:700;">Cycle</label>
            <input class="input-field" name="cycle" value="Q3-2026" />
          </div>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Topic / Cue Card Title *</label>
          <input class="input-field" name="topic" required placeholder="e.g. Coffee Shops / Describe a helpful app" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">${lang === 'vi' ? 'Danh sách câu hỏi (Part 1) hoặc các ý You should say (Part 2) — mỗi dòng 1 ý *' : 'Questions (Part 1) or Bullets (Part 2) — one per line *'}</label>
          <textarea class="textarea-field" name="lines" rows="5" required placeholder="Do you often visit coffee shops?&#10;What do you usually order?&#10;Do you prefer studying in a café or at home?"></textarea>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Sample Answer (Optional)</label>
          <textarea class="textarea-field" name="sample" rows="3" placeholder="Band 7.5+ sample response…"></textarea>
        </div>
        <button class="btn btn-primary" type="submit">${lang === 'vi' ? 'Lưu & Kích hoạt ngay' : 'Save & Activate'}</button>
      </form>
    `;
  }

  if (tab === 'writing') {
    return `
      <form id="st-writing-form" style="display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;">${lang === 'vi' ? 'Tạo đề Writing Task 1 / Task 2' : 'Create Writing Prompt'}</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
          <div>
            <label style="font-size:13px;font-weight:700;">Task</label>
            <select class="select-field" name="task" style="width:100%;">
              <option value="2">Task 2 (40m)</option>
              <option value="1">Task 1 (20m)</option>
            </select>
          </div>
          <div>
            <label style="font-size:13px;font-weight:700;">Type</label>
            <input class="input-field" name="essayType" value="Opinion" />
          </div>
          <div>
            <label style="font-size:13px;font-weight:700;">Topic</label>
            <input class="input-field" name="topic" value="Society" />
          </div>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Title *</label>
          <input class="input-field" name="title" required placeholder="e.g. Working Four Days a Week" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Prompt *</label>
          <textarea class="textarea-field" name="prompt" rows="4" required placeholder="Paste the full IELTS Writing prompt here…"></textarea>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">${lang === 'vi' ? 'Ảnh biểu đồ Task 1 (tùy chọn)' : 'Task 1 Chart Image (optional)'}</label>
          <input class="input-field" type="file" name="chartFile" accept="image/*" />
        </div>
        <button class="btn btn-primary" type="submit">${lang === 'vi' ? 'Lưu & Kích hoạt ngay' : 'Save & Activate'}</button>
      </form>
    `;
  }

  if (tab === 'reading') {
    return `
      <form id="st-reading-form" style="display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;">${lang === 'vi' ? 'Tạo bài đọc Reading nhanh' : 'Quick Reading Passage Builder'}</h3>
        <div>
          <label style="font-size:13px;font-weight:700;">Passage Title *</label>
          <input class="input-field" name="title" required placeholder="e.g. History of Vertical Farming" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Passage Text (mỗi đoạn 1 dòng trống) *</label>
          <textarea class="textarea-field" name="passage" rows="5" required placeholder="Paste your reading passage paragraphs here…"></textarea>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">True / False / Not Given Questions (format: <code>Statement | TRUE | Explanation</code>)</label>
          <textarea class="textarea-field" name="questions" rows="4" required placeholder="Vertical farms use less water than open fields. | TRUE | Paragraph 1 confirms 90% less water.&#10;All crops can grow indoors profitably. | FALSE | Cereal crops remain costly."></textarea>
        </div>
        <button class="btn btn-primary" type="submit">${lang === 'vi' ? 'Lưu & Kích hoạt ngay' : 'Save & Activate'}</button>
      </form>
    `;
  }

  if (tab === 'listening') {
    return `
      <form id="st-listening-form" style="display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;">${lang === 'vi' ? 'Tạo đề Listening nhanh' : 'Quick Listening Builder'}</h3>
        <div>
          <label style="font-size:13px;font-weight:700;">Section Title *</label>
          <input class="input-field" name="title" required placeholder="e.g. Library Tour Orientation" />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Audio Path or URL (e.g. <code>./assets/audio/listening/my-track.mp3</code>)</label>
          <input class="input-field" name="audio" placeholder="./assets/audio/listening/..." />
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Gap-fill Note Template (use <code>{{1}}</code>, <code>{{2}}</code>) *</label>
          <textarea class="textarea-field" name="template" rows="3" required placeholder="Opening time: {{1}} a.m. | Student card fee: £{{2}}"></textarea>
        </div>
        <div>
          <label style="font-size:13px;font-weight:700;">Answers (one per line matching 1, 2, …) *</label>
          <textarea class="textarea-field" name="answers" rows="3" required placeholder="8:30&#10;15"></textarea>
        </div>
        <button class="btn btn-primary" type="submit">${lang === 'vi' ? 'Lưu & Kích hoạt ngay' : 'Save & Activate'}</button>
      </form>
    `;
  }

  return `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <h3 style="margin:0;">${lang === 'vi' ? 'Nhập trực tiếp file JSON theo chuẩn SCHEMA.md' : 'Import Schema-Valid JSON'}</h3>
      <select class="select-field" id="st-import-bucket">
        <option value="speakingPart1">Speaking Part 1</option>
        <option value="speakingPart2">Speaking Part 2</option>
        <option value="writingTask1">Writing Task 1</option>
        <option value="writingTask2">Writing Task 2</option>
        <option value="reading">Reading Test</option>
        <option value="listening">Listening Test</option>
      </select>
      <textarea class="textarea-field" id="st-import-json" rows="9" placeholder='{ "id": "custom-1", ... }'></textarea>
      <button class="btn btn-primary" id="st-import-btn" style="align-self:flex-start;">Import JSON</button>
    </div>
  `;
}

function renderCustomList(custom, lang) {
  const buckets = [
    ['speakingPart1', 'Speaking P1', 'content/speaking/part1/'],
    ['speakingPart2', 'Speaking P2', 'content/speaking/part2/'],
    ['writingTask1', 'Writing T1', 'content/writing/task1/'],
    ['writingTask2', 'Writing T2', 'content/writing/task2/'],
    ['reading', 'Reading', 'content/reading/sets/'],
    ['listening', 'Listening', 'content/listening/sets/'],
  ];

  const rows = [];
  for (const [bucket, label, folder] of buckets) {
    for (const item of custom[bucket] || []) {
      rows.push({ bucket, label, folder, item });
    }
  }

  if (!rows.length) {
    return `<div class="empty-state" style="padding:24px;">${lang === 'vi' ? 'Bạn chưa tạo đề tùy chỉnh nào. Hãy dùng form bên trái để thêm đề mới!' : 'No custom items yet. Use the form on the left to add one!'}</div>`;
  }

  return `
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${rows.map(({ bucket, label, folder, item }) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-canvas);border:1px solid var(--border);">
          <div style="min-width:0;">
            <span class="badge badge-accent">${label}</span>
            <strong style="margin-left:6px;font-size:14px;">${escapeHtml(item.title || item.topic)}</strong>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">→ <code>${folder}${escapeHtml(item.id)}.json</code></div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button class="btn btn-xs" data-exp-bucket="${bucket}" data-exp-id="${escapeHtml(item.id)}" title="Download .json">
              <span class="material-symbols-rounded" style="font-size:16px;">download</span> .json
            </button>
            <button class="btn btn-xs" data-del-bucket="${bucket}" data-del-id="${escapeHtml(item.id)}" title="Delete">
              <span class="material-symbols-rounded" style="font-size:16px;color:var(--danger);">delete</span>
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function bindCreatorHandlers(container, lang, onRefresh) {
  container.querySelector('#st-speaking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const part = Number(fd.get('part'));
    const topic = String(fd.get('topic')).trim();
    const lines = String(fd.get('lines')).split('\n').map((s) => s.trim()).filter(Boolean);
    const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28) || Date.now();
    if (part === 2) {
      saveCustomAsset('speakingPart2', {
        id: `sp-p2-custom-${slug}`,
        part: 2,
        topic,
        cycle: String(fd.get('cycle') || 'Custom'),
        category: 'Custom',
        prepSeconds: 60,
        talkSeconds: 120,
        bullets: lines,
        sampleAnswer: String(fd.get('sample') || '').trim(),
        vocab: [],
        part3FollowUps: []
      });
    } else {
      saveCustomAsset('speakingPart1', {
        id: `sp-p1-custom-${slug}`,
        part: 1,
        topic,
        cycle: String(fd.get('cycle') || 'Custom'),
        category: 'Custom',
        questions: lines.map((q, i) => ({ id: `q${i + 1}`, text: q, sampleAnswer: i === 0 ? String(fd.get('sample') || '').trim() : '', vocab: [] }))
      });
    }
    showToast(lang === 'vi' ? 'Đã thêm chủ đề Speaking vào danh sách!' : 'Speaking topic added!', 'success');
    onRefresh?.();
  });

  container.querySelector('#st-writing-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const task = Number(fd.get('task'));
    const title = String(fd.get('title')).trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28) || Date.now();
    let chartImage = '';
    const file = fd.get('chartFile');
    if (file && file.size > 0) {
      chartImage = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    }
    const bucket = task === 1 ? 'writingTask1' : 'writingTask2';
    saveCustomAsset(bucket, {
      id: `wr-t${task}-custom-${slug}`,
      task,
      title,
      year: new Date().getFullYear(),
      essayType: String(fd.get('essayType') || 'Custom'),
      topic: String(fd.get('topic') || 'Custom'),
      durationMinutes: task === 1 ? 20 : 40,
      minWords: task === 1 ? 150 : 250,
      chartImage,
      prompt: String(fd.get('prompt')).trim(),
      outline: [],
      samples: []
    });
    showToast(lang === 'vi' ? 'Đã thêm đề Writing mới!' : 'Writing prompt added!', 'success');
    onRefresh?.();
  });

  container.querySelector('#st-reading-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = String(fd.get('title')).trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) || Date.now();
    const passageHtml = String(fd.get('passage'))
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('\n');
    const items = String(fd.get('questions'))
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line, i) => {
        const [prompt, ans = 'TRUE', exp = ''] = line.split('|').map((x) => x.trim());
        return { number: i + 1, prompt, answer: ans.toUpperCase(), explanation: exp };
      });
    saveCustomAsset('reading', {
      id: `rd-custom-${slug}`,
      title,
      set: 'Custom Pack',
      category: 'Custom',
      durationMinutes: 20,
      totalQuestions: items.length,
      questionTypes: ['True / False / Not Given'],
      passages: [{
        id: `rd-custom-${slug}-p1`,
        number: 1,
        title,
        durationMinutes: 20,
        questionRange: `1–${items.length}`,
        questionTypes: ['True / False / Not Given'],
        passageHtml,
        questionGroups: [{ type: 'tfng', instruction: 'Choose TRUE, FALSE, or NOT GIVEN.', items }]
      }]
    });
    showToast(lang === 'vi' ? 'Đã thêm bài đọc Reading!' : 'Reading passage added!', 'success');
    onRefresh?.();
  });

  container.querySelector('#st-listening-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = String(fd.get('title')).trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) || Date.now();
    const ansLines = String(fd.get('answers')).split('\n').map((s) => s.trim()).filter(Boolean);
    saveCustomAsset('listening', {
      id: `ls-custom-${slug}`,
      title,
      set: 'Custom Pack',
      category: 'Custom',
      durationMinutes: 10,
      totalQuestions: ansLines.length,
      questionTypes: ['Note Completion'],
      sections: [{
        id: `ls-custom-${slug}-s1`,
        number: 1,
        title,
        durationMinutes: 10,
        questionRange: `1–${ansLines.length}`,
        audio: String(fd.get('audio') || '').trim(),
        questionTypes: ['Note Completion'],
        transcript: [],
        questionGroups: [{
          type: 'completion',
          instruction: 'Complete the notes below.',
          template: `<p>${escapeHtml(String(fd.get('template')))}</p>`,
          items: ansLines.map((a, i) => ({ number: i + 1, answer: [a], explanation: '' }))
        }]
      }]
    });
    showToast(lang === 'vi' ? 'Đã thêm bài Listening!' : 'Listening test added!', 'success');
    onRefresh?.();
  });

  container.querySelector('#st-import-btn')?.addEventListener('click', () => {
    const bucket = container.querySelector('#st-import-bucket').value;
    const raw = container.querySelector('#st-import-json').value;
    try {
      const obj = JSON.parse(raw);
      if (!obj.id) obj.id = `custom-${Date.now()}`;
      saveCustomAsset(bucket, obj);
      showToast(lang === 'vi' ? 'Nhập JSON thành công!' : 'JSON imported!', 'success');
      onRefresh?.();
    } catch (err) {
      showToast('Invalid JSON: ' + err.message, 'danger');
    }
  });

  container.querySelectorAll('[data-exp-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bucket = btn.dataset.expBucket;
      const item = (getState().customAssets[bucket] || []).find((x) => x.id === btn.dataset.expId);
      if (item) downloadJsonFile(`${item.id}.json`, item);
    });
  });

  container.querySelectorAll('[data-del-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteCustomAsset(btn.dataset.delBucket, btn.dataset.delId);
      showToast(lang === 'vi' ? 'Đã xóa đề tùy chỉnh.' : 'Custom item removed.', 'info');
      onRefresh?.();
    });
  });
}
