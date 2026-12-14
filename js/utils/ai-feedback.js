// Optional Client-Side BYOK AI Evaluator (Gemini / OpenAI) for Writing & Speaking Rubrics
// Runs directly from the browser using the user's own API key saved locally (never sent to any third-party backend).

import { getState } from '../store.js';

export async function evaluateWithAI({ skill, prompt, responseText, lang = 'vi' }) {
  const { aiConfig } = getState();
  if (!aiConfig.apiKey || !aiConfig.apiKey.trim()) {
    throw new Error(
      lang === 'vi'
        ? 'Chưa nhập API key. Hãy vào mục "Cài đặt & AI" để dán Gemini hoặc OpenAI API key của bạn.'
        : 'No API key configured. Open "Settings & AI" in the sidebar to add your personal Gemini or OpenAI key.'
    );
  }

  const systemInstruction =
    skill === 'writing'
      ? `You are a certified IELTS Writing Examiner. Evaluate the essay concisely in ${lang === 'vi' ? 'Vietnamese (keep English examples)' : 'English'}. Return clear Markdown with: 1) Estimated Overall Band & 4 criteria scores (Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy), 2) Top 3 Strengths, 3) Top 4 Specific Corrections (Original -> Improved), 4) One Upgraded Band 8.0 paragraph rewrite.`
      : `You are a certified IELTS Speaking Examiner. Evaluate the candidate transcript concisely in ${lang === 'vi' ? 'Vietnamese (keep English examples)' : 'English'}. Return clear Markdown with: 1) Estimated Band across Fluency & Coherence, Lexical Resource, Grammar, 2) Vocabulary upgrades (Band 7.5–8.5), 3) Grammar fixes, 4) One natural Band 8.0 model response.`;

  const userMsg = `Prompt:\n${prompt}\n\nCandidate Response:\n${responseText}`;

  if (aiConfig.provider === 'openai') {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${aiConfig.apiKey.trim()}`
      },
      body: JSON.stringify({
        model: aiConfig.model || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemInstruction },
          { role: 'user', content: userMsg }
        ],
        temperature: 0.4
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`OpenAI API error (${res.status}): ${errText.slice(0, 180)}`);
    }
    const data = await res.json();
    return data.choices?.[0]?.message?.content || 'No feedback returned.';
  }

  // Default: Google Gemini REST API
  const model = aiConfig.model || 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiConfig.apiKey.trim())}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: userMsg }] }],
      generationConfig: { temperature: 0.4 }
    })
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 180)}`);
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No feedback returned.';
}
