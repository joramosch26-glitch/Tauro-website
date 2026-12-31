export function pickSpanishVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  return (
    voices.find((voice) => voice.lang.toLowerCase().startsWith("es") && /google|natural|paulina|monica|jorge/i.test(voice.name)) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("es")) ??
    null
  );
}

function readingMs(text: string) {
  return Math.min(7000, Math.max(1600, 800 + text.length * 42));
}

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      window.clearTimeout(timer);
      resolve();
    }, { once: true });
  });
}

async function voicesReady(): Promise<boolean> {
  if (!window.speechSynthesis) return false;
  if (window.speechSynthesis.getVoices().length > 0) return true;
  await new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, 400);
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      window.clearTimeout(timer);
      resolve();
    }, { once: true });
  });
  return window.speechSynthesis.getVoices().length > 0;
}

export function speak(text: string, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    void (async () => {
      const started = Date.now();
      const minimum = readingMs(text);
      const finish = () => resolve();

      if (!(await voicesReady()) || signal.aborted) {
        await wait(minimum, signal);
        finish();
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-US";
      utterance.rate = 0.96;
      utterance.pitch = 0.92;
      const voice = pickSpanishVoice();
      if (voice) utterance.voice = voice;

      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        const remaining = minimum - (Date.now() - started);
        if (remaining > 0 && !signal.aborted) {
          window.setTimeout(finish, remaining);
        } else {
          finish();
        }
      };
      utterance.onend = settle;
      utterance.onerror = settle;
      signal.addEventListener("abort", () => {
        window.speechSynthesis.cancel();
        settled = true;
        finish();
      }, { once: true });

      window.speechSynthesis.speak(utterance);
      window.setTimeout(settle, Math.min(16000, 1800 + text.length * 70));
    })();
  });
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();
}
