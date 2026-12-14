// Browser Web Speech API Helper (Vocabulary pronunciation + Speaking examiner voice + Listening fallback)

export function speakText(text, { lang = 'en-GB', rate = 0.96, onEnd = null } = {}) {
  if (!('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()) && /google|natural|sonia|ryan|daniel|serena/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase())) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  if (preferred) utter.voice = preferred;

  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utter);
  return true;
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
