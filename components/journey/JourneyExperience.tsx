"use client";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Camera,
  Check,
  Leaf,
  Droplets,
  Package,
  Hand,
  Settings2,
  Waves,
  Sprout,
} from "lucide-react";
import {
  JOURNEY_DURATION,
  JOURNEY_STEP_SECONDS,
  journeyFrame,
  journeySteps,
} from "@/lib/journey";

const JourneyScene = dynamic(() => import("./JourneyScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center gap-3 bg-white text-sm text-[#697266]">
      <Leaf size={22} className="text-[var(--color-zeytun)]" />
      3B hikâyeniz hazırlanıyor…
    </div>
  ),
});
const icons = [Hand, Leaf, Droplets, Settings2, Waves, Sprout, Package];
function clock(seconds: number) {
  return (
    Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0") +
    ":" +
    Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0")
  );
}
export default function JourneyExperience() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [cameraRevision, setCameraRevision] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [seek, setSeek] = useState({ time: 0, revision: 0 });
  const frame = journeyFrame(time);
  const current = journeySteps[frame.index];
  const completed = time >= JOURNEY_DURATION;
  const onReady = useCallback(() => {
    setReady(true);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const onError = useCallback(() => {
    setError(true);
    setPlaying(false);
  }, []);
  const onProgress = useCallback((value: number) => {
    setTime(value);
    if (value >= JOURNEY_DURATION) setPlaying(false);
  }, []);
  function goTo(value: number, autoplay = false) {
    setTime(value);
    setSeek((previous) => ({ time: value, revision: previous.revision + 1 }));
    setPlaying(autoplay);
  }
  return (
    <div>
      <section
        id="journey-viewer"
        className="scroll-mt-32 overflow-hidden rounded-2xl border border-[var(--color-saman)] bg-white"
        aria-label="Zeytinin ağaçtan şişeye 3B yolculuğu"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-saman)] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f5ec] text-[var(--color-zeytun)]">
              <Leaf size={18} />
            </span>
            <div>
              <p className="text-sm font-bold">Zeytinin yolculuğu</p>
              <p className="mt-0.5 text-xs text-[#697266]">
                Yakın plan · Sahne {frame.index + 1} / {journeySteps.length}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCameraRevision((value) => value + 1)}
            disabled={!ready || error}
            className="flex min-h-11 items-center gap-2 rounded-lg border border-[var(--color-saman)] px-3 text-sm font-semibold disabled:opacity-40"
          >
            <Camera size={16} /> Kamerayı sıfırla
          </button>
        </div>
        <div className="relative h-[430px] overflow-hidden bg-white sm:h-[480px] lg:h-[520px]">
          {!error && (
            <JourneyScene
              playing={playing}
              speed={speed}
              cameraRevision={cameraRevision}
              seek={seek}
              onProgress={onProgress}
              onReady={onReady}
              onError={onError}
            />
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#f7f9f4] px-8 text-center">
              <Leaf size={42} className="text-[var(--color-zeytun)]" />
              <h2 className="text-xl font-bold">
                3B görüntüleme bu tarayıcıda açılamadı
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#697266]">
                Donanım hızlandırmayı destekleyen güncel bir tarayıcıda tekrar
                deneyebilirsiniz. Yolculuğun tüm adımlarını aşağıdaki
                başlıklardan okumaya devam edebilirsiniz.
              </p>
            </div>
          )}
          <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-[var(--color-saman)] bg-white/95 px-3 py-2 text-xs text-[#697266] sm:left-6">
            <span className="font-bold text-[var(--color-zeytun)]">
              {completed ? "Yolculuk tamamlandı" : current.short}
            </span>
            <span className="mt-1 block">
              {completed ? "Ağaçtan sofraya uzanan emek." : current.title}
            </span>
          </div>
          <span className="pointer-events-none absolute bottom-3 right-4 rounded-full bg-white/85 px-3 py-1 text-xs text-[#697266]">
            Temsili üretim animasyonu
          </span>
        </div>
        <div className="border-t border-[var(--color-saman)] px-5 py-5 sm:px-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!ready || error}
                onClick={() => {
                  if (completed) goTo(0, true);
                  else setPlaying((value) => !value);
                }}
                aria-label={
                  playing
                    ? "Animasyonu duraklat"
                    : completed
                      ? "Animasyonu yeniden oynat"
                      : "Animasyonu oynat"
                }
                className="flex min-h-11 items-center gap-2 rounded-lg bg-[var(--color-zeytun)] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-40"
              >
                {playing ? <Pause size={17} /> : <Play size={17} />}
                {playing ? "Duraklat" : completed ? "Yeniden izle" : "Oynat"}
              </button>
              <button
                type="button"
                disabled={!ready || error}
                onClick={() => goTo(0, false)}
                aria-label="Animasyonu başa sar"
                className="rounded-lg border border-[var(--color-saman)] p-3 disabled:opacity-40"
              >
                <RotateCcw size={17} />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <output
                aria-label="Animasyon süresi"
                className="text-sm tabular-nums text-[#697266]"
              >
                {clock(time)} / {clock(JOURNEY_DURATION)}
              </output>
              <label className="flex items-center gap-2 text-sm">
                <span className="sr-only">Animasyon hızı</span>
                <select
                  aria-label="Animasyon hızı"
                  value={speed}
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  className="min-h-11 rounded-lg border border-[var(--color-saman)] bg-white py-2 pl-3"
                >
                  <option value={1}>1× hız</option>
                  <option value={1.5}>1,5× hız</option>
                  <option value={2}>2× hız</option>
                </select>
              </label>
            </div>
          </div>
          <label htmlFor="journey-progress" className="sr-only">
            Animasyonda ilerle
          </label>
          <input
            id="journey-progress"
            aria-valuetext={current.title + ", " + clock(time)}
            type="range"
            min={0}
            max={JOURNEY_DURATION}
            step={0.1}
            value={time}
            disabled={!ready || error}
            onChange={(event) => goTo(Number(event.target.value), false)}
            className="block h-5 w-full cursor-pointer accent-[var(--color-zeytun)] disabled:opacity-40"
          />
          <p className="mt-3 text-xs leading-relaxed text-[#697266]">
            Her sahneyi yakından izleyin; çiftçi sağa yürüdüğünde sonraki aşama
            başlar. Aşağıdan istediğiniz sahneye geçebilir, masaüstünde
            görüntüyü sürükleyerek döndürebilirsiniz.
          </p>
        </div>
      </section>
      <div
        className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
        aria-label="Yolculuğun adımları"
      >
        {journeySteps.map((step, index) => {
          const Icon = icons[index];
          const active = frame.index === index;
          const done = time >= (index + 1) * JOURNEY_STEP_SECONDS;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                goTo(index * JOURNEY_STEP_SECONDS, ready && !error);
                document
                  .getElementById("journey-viewer")
                  ?.scrollIntoView({ block: "start" });
              }}
              aria-pressed={active}
              className={`flex min-h-24 flex-col items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${active ? "border-[var(--color-zeytun)] bg-[#f2f6ed] text-[var(--color-zeytun)]" : "border-[var(--color-saman)] bg-white hover:bg-[#f7f9f4]"}`}
            >
              {done ? (
                <Check size={20} />
              ) : (
                <Icon size={20} strokeWidth={1.5} />
              )}
              <span className="font-semibold">{step.title}</span>
            </button>
          );
        })}
      </div>
      <section
        className="mt-6 grid gap-5 rounded-xl border border-[var(--color-saman)] p-6 sm:grid-cols-[1fr_2fr] sm:p-8"
        aria-labelledby="journey-step-title"
      >
        <div>
          <span className="eyebrow mb-3">
            {completed ? "Sofranıza hazır" : current.short}
          </span>
          <h2
            id="journey-step-title"
            className="font-[family-name:var(--font-playfair-display)] text-3xl"
          >
            {completed ? "Bir damlada bütün bir yolculuk." : current.title}
          </h2>
          <p role="status" className="mt-3 text-sm text-[var(--color-zeytun)]">
            {completed
              ? "Tüm adımları tamamladınız."
              : `Adım ${frame.index + 1} / ${journeySteps.length}`}
          </p>
        </div>
        <div>
          <p className="leading-[1.85] text-[#697266]">{current.description}</p>
          <p className="mt-4 border-l-2 border-[#b9c5ad] pl-4 text-sm leading-relaxed text-[#697266]">
            {current.detail}
          </p>
        </div>
      </section>
    </div>
  );
}
