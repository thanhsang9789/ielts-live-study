// Microphone Soundcheck Meter + MediaRecorder Voice Recording + Optional Web Speech Live Transcript

export class VoiceRecorder {
  constructor() {
    this.stream = null;
    this.mediaRecorder = null;
    this.chunks = [];
    this.audioCtx = null;
    this.analyser = null;
    this.meterRaf = null;
    this.recognition = null;
    this.transcript = '';
  }

  async initMic(onLevel) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Microphone API unavailable in this browser.');
    }
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const source = this.audioCtx.createMediaStreamSource(this.stream);
    this.analyser = this.audioCtx.createAnalyser();
    this.analyser.fftSize = 256;
    source.connect(this.analyser);

    const data = new Uint8Array(this.analyser.frequencyBinCount);
    const loop = () => {
      if (!this.analyser) return;
      this.analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      const level = Math.min(1, (sum / data.length) / 70);
      onLevel?.(level);
      this.meterRaf = requestAnimationFrame(loop);
    };
    loop();
    return true;
  }

  startRecording(onTranscript) {
    if (!this.stream) return false;
    this.chunks = [];
    this.transcript = '';

    const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '';
    this.mediaRecorder = mime
      ? new MediaRecorder(this.stream, { mimeType: mime })
      : new MediaRecorder(this.stream);

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.start(250);

    // Optional SpeechRecognition live transcript (Chrome/Edge)
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        this.recognition = new SR();
        this.recognition.lang = 'en-US';
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.onresult = (event) => {
          let text = '';
          for (let i = 0; i < event.results.length; i++) {
            text += event.results[i][0].transcript + ' ';
          }
          this.transcript = text.trim();
          onTranscript?.(this.transcript);
        };
        this.recognition.start();
      } catch {
        this.recognition = null;
      }
    }
    return true;
  }

  stopRecording() {
    return new Promise((resolve) => {
      if (this.recognition) {
        try { this.recognition.stop(); } catch {}
        this.recognition = null;
      }
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve({ url: null, blob: null, transcript: this.transcript });
        return;
      }
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mediaRecorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        resolve({ url, blob, transcript: this.transcript });
      };
      this.mediaRecorder.stop();
    });
  }

  dispose() {
    if (this.meterRaf) cancelAnimationFrame(this.meterRaf);
    if (this.recognition) {
      try { this.recognition.stop(); } catch {}
    }
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try { this.mediaRecorder.stop(); } catch {}
    }
    if (this.stream) {
      this.stream.getTracks().forEach((tr) => tr.stop());
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
    }
    this.stream = null;
    this.analyser = null;
    this.audioCtx = null;
  }
}
