import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Orb from "./Orb";
import { createClapState, detectClap, micLevel } from "./clap";
import {
  company,
  fetchWeather,
  formatFollowers,
  instagramSnapshot,
  operationsSnapshot,
  serviceAreas,
  services,
  type WeatherReading,
} from "./data";
import { answerQuestion, buildBriefing } from "./briefing";
import { speak, stopSpeaking } from "./speech";

type Phase = "idle" | "initiating" | "briefing" | "ready";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

export default function JarvisApp() {
  const now = useClock();
  const [phase, setPhase] = useState<Phase>("idle");
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState("");
  const [level, setLevel] = useState(0);
  const [subtitle, setSubtitle] = useState("Aplaude para despertar a JARVIS.");
  const [activePanel, setActivePanel] = useState("core");
  const [weather, setWeather] = useState<WeatherReading[]>([]);
  const [question, setQuestion] = useState("");
  const phaseRef = useRef(phase);
  const weatherRef = useRef(weather);
  const abortRef = useRef<AbortController | null>(null);
  phaseRef.current = phase;
  weatherRef.current = weather;

  const clock = useMemo(
    () =>
      new Intl.DateTimeFormat("es-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "America/Denver",
      }).format(now),
    [now],
  );

  useEffect(() => {
    let cancelled = false;
    fetchWeather()
      .then((readings) => {
        if (!cancelled) setWeather(readings);
      })
      .catch(() => {
        if (!cancelled) setWeather([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  async function runBriefing() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setPhase("initiating");
    setActivePanel("core");
    setSubtitle("SISTEMA INICIADO...");
    await new Promise((resolve) => window.setTimeout(resolve, 1400));
    if (controller.signal.aborted) return;

    setPhase("briefing");
    const steps = buildBriefing(weatherRef.current);
    for (const step of steps) {
      if (controller.signal.aborted) return;
      setActivePanel(step.panel);
      setSubtitle(step.text);
      await speak(step.text, controller.signal);
    }
    if (!controller.signal.aborted) setPhase("ready");
  }

  function wake() {
    if (phaseRef.current === "initiating" || phaseRef.current === "briefing") return;
    void runBriefing();
  }

  function sleep() {
    abortRef.current?.abort();
    stopSpeaking();
    setPhase("idle");
    setActivePanel("core");
    setSubtitle(listening ? "En reposo. Aplaude para despertar." : "Aplaude para despertar a JARVIS.");
  }

  async function enableMic() {
    setMicError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audio = new AudioContext();
      const source = audio.createMediaStreamSource(stream);
      const analyser = audio.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const samples = new Float32Array(analyser.fftSize);
      const clapState = createClapState();
      setListening(true);
      setSubtitle("Escuchando. Aplaude para despertar.");

      const tick = () => {
        analyser.getFloatTimeDomainData(samples);
        setLevel(micLevel(samples));
        if (detectClap(samples, clapState, performance.now())) {
          if (phaseRef.current === "idle" || phaseRef.current === "ready") wake();
        }
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    } catch {
      setMicError("No pude abrir el micrófono. Puedes despertarlo con el botón.");
    }
  }

  async function onAsk(event: FormEvent) {
    event.preventDefault();
    const reply = answerQuestion(question, weather);
    setQuestion("");
    setPhase("ready");
    setActivePanel("core");
    setSubtitle(reply);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    await speak(reply, controller.signal);
  }

  const showBoard = phase === "briefing" || phase === "ready";

  return (
    <div className="jarvis-shell">
      <div className="jarvis-grid" />
      <header className="jarvis-top">
        <div>
          <p className="jarvis-kicker">TAURO PAINTING · {company.tagline.toUpperCase()}</p>
          <p className="jarvis-clock">{clock}</p>
        </div>
        <p className="jarvis-status">{phase === "idle" ? "En reposo" : phase === "ready" ? "En línea" : "Briefing"}</p>
      </header>

      <main className="jarvis-stage">
        {!showBoard ? (
          <section className="jarvis-idle">
            <Orb awake={phase !== "idle"} level={level} />
            <h1>{phase === "initiating" ? "SISTEMA INICIADO..." : `Buenas, ${company.owner}`}</h1>
            <p>{subtitle}</p>
            <div className="jarvis-actions">
              <button type="button" onClick={() => void enableMic()} disabled={listening}>
                {listening ? "MICRÓFONO ACTIVO" : "ACTIVAR ESCUCHA"}
              </button>
              <button type="button" onClick={wake}>DESPERTAR</button>
            </div>
            {micError ? <p>{micError}</p> : null}
          </section>
        ) : (
          <section className="jarvis-board" aria-label="Tablero de Tauro Painting">
            <article className={`jarvis-panel ${activePanel === "instagram" ? "is-active" : ""}`}>
              <h2>INSTAGRAM · {company.handle}</h2>
              <p className="jarvis-metric">{formatFollowers(instagramSnapshot.followers)}</p>
              <p>{instagramSnapshot.posts} publicaciones · neto 30 días {instagramSnapshot.netFollowers30d}</p>
              <p>Corte del {instagramSnapshot.asOf}</p>
            </article>

            <article className={`jarvis-panel ${activePanel === "operations" || activePanel === "core" ? "is-active" : ""}`}>
              <h2>OPERACIÓN</h2>
              <p className="jarvis-metric">{operationsSnapshot.paintApplicants}</p>
              <p>Aplicantes de pintura · corte del {operationsSnapshot.asOf}</p>
              <p>Finanzas: sin cifras todavía.</p>
            </article>

            <article className={`jarvis-panel ${activePanel === "weather" ? "is-active" : ""}`}>
              <h2>CLIMA</h2>
              {weather.length === 0 ? <p>Leyendo Midway, Park City y Orem…</p> : null}
              <ul>
                {weather.map((reading) => (
                  <li key={reading.name}>
                    {reading.name}: {reading.temperatureF === null ? reading.summary : `${reading.temperatureF}°F · ${reading.summary}`}
                  </li>
                ))}
              </ul>
            </article>

            <article className={`jarvis-panel ${activePanel === "decisions" ? "is-active" : ""}`}>
              <h2>DECISIONES PENDIENTES</h2>
              <p className="jarvis-metric">{operationsSnapshot.pendingDecisions}</p>
              <ul>
                {operationsSnapshot.knownDecisions.map((decision) => (
                  <li key={decision}>{decision}</li>
                ))}
              </ul>
              <p>El corte registra 4 decisiones. Estas dos quedaron dichas en el briefing.</p>
            </article>

            <article className={`jarvis-panel ${activePanel === "services" ? "is-active" : ""}`}>
              <h2>SERVICIOS Y ZONAS</h2>
              <ul>
                {services.map((service) => (
                  <li key={service.title}>{service.title}</li>
                ))}
              </ul>
              <p>{serviceAreas.slice(0, 8).join(" · ")} · y más</p>
            </article>

            <article className={`jarvis-panel ${activePanel === "contact" ? "is-active" : ""}`}>
              <h2>CONTACTO</h2>
              <p>{company.phone}</p>
              <p>{company.email}</p>
              <p>{company.handle}</p>
              <p>tauropainting.com</p>
            </article>
          </section>
        )}
      </main>

      {showBoard ? <p className="jarvis-subtitle" aria-live="polite">{subtitle}</p> : null}

      {phase === "ready" ? (
        <form className="jarvis-ask" onSubmit={(event) => void onAsk(event)}>
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Pregúntale a JARVIS por Instagram, clima, servicios…"
            aria-label="Pregunta para JARVIS"
          />
          <button type="submit">PREGUNTAR</button>
          <button type="button" onClick={sleep}>REPOSO</button>
        </form>
      ) : null}

      {phase === "briefing" ? (
        <div className="jarvis-actions" style={{ position: "relative", zIndex: 2, marginBottom: 18 }}>
          <button type="button" onClick={sleep}>DETENER</button>
        </div>
      ) : null}

      <p className="jarvis-note">
        Solo lectura. Nada se publica, se manda ni se paga desde aquí. El aplauso despierta el briefing; el botón queda de respaldo.
      </p>
    </div>
  );
}
