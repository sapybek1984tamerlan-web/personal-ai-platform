"use client";

import { Lightbulb, Loader2, WandSparkles } from "lucide-react";
import { useState } from "react";

const fallbackIdeas = [
  "AI-консультант для малого бизнеса: собирает заявку, уточняет цель, формирует план MVP и список первых задач.",
  "Платформа быстрых лендингов: пользователь отвечает на 8 вопросов, а AI собирает структуру сайта и текст для соцсетей.",
  "Startup Builder: мини-игра, где пользователь выбирает нишу, проблему и аудиторию, а AI оценивает идею по рынку и сложности запуска.",
];

export function IdeaGeneratorPanel() {
  const [prompt, setPrompt] = useState("Сгенерируй MVP-идею для локального бизнеса с AI-автоматизацией");
  const [idea, setIdea] = useState(fallbackIdeas[0]);
  const [isLoading, setIsLoading] = useState(false);

  async function generateIdea() {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/ideas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });

      if (!response.ok) throw new Error("Idea generator is unavailable");
      const data = (await response.json()) as { idea: string };
      setIdea(data.idea);
    } catch {
      setIdea(fallbackIdeas[Math.floor(Math.random() * fallbackIdeas.length)]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">AI Idea Generator</p>
          <h2 className="mt-3 text-2xl font-black text-ink dark:text-white">Генератор стартапов, MVP и бизнес-идей</h2>
        </div>
        <Lightbulb className="h-9 w-9 text-flame" />
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-bold text-ink/60 dark:text-white/60">Запрос</span>
        <textarea
          className="mt-2 min-h-24 w-full resize-y rounded-lg border border-ink/10 bg-white px-3 py-3 font-medium text-ink outline-none transition focus:border-leaf dark:border-white/10 dark:bg-black/30 dark:text-white"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
        />
      </label>

      <button
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-5 font-black text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        type="button"
        onClick={() => void generateIdea()}
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <WandSparkles className="h-5 w-5" />}
        Сгенерировать идею
      </button>

      <div className="mt-5 rounded-lg bg-mint p-4 text-leaf dark:bg-white/10 dark:text-mint">
        <p className="text-sm font-black uppercase tracking-[0.14em]">Результат</p>
        <p className="mt-3 text-base font-semibold leading-7">{idea}</p>
      </div>
    </div>
  );
}
