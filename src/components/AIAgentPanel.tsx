"use client";

import { Bot, Send, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

type ChatMessage = {
  role: "user" | "agent";
  text: string;
};

const starterMessages: ChatMessage[] = [
  {
    role: "agent",
    text: "Привет! Я AI-агент платформы. Могу помочь выбрать услугу, оформить заявку или сгенерировать MVP-идею.",
  },
];

const fallbackAnswers = [
  "Для старта я бы предложил мини-MVP: цель, аудитория, 3 функции, демо-страница и план запуска.",
  "Хорошая заявка должна содержать задачу, срок, бюджетный диапазон, примеры и критерии успеха.",
  "Если нужен сайт для соцсетей, важны первый экран, понятная услуга, доверие, контакты и быстрая форма заявки.",
];

export function AIAgentPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window === "undefined") return starterMessages;

    try {
      const saved = window.localStorage.getItem("personal-ai-chat");
      return saved ? (JSON.parse(saved) as ChatMessage[]) : starterMessages;
    } catch {
      return starterMessages;
    }
  });
  const [input, setInput] = useState("Какой MVP можно сделать для малого бизнеса?");

  useEffect(() => {
    window.localStorage.setItem("personal-ai-chat", JSON.stringify(messages));
  }, [messages]);

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/agent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: nextMessages.slice(-8) }),
      });

      if (!response.ok) throw new Error("AI API is unavailable");
      const data = (await response.json()) as { answer: string };
      setMessages([...nextMessages, { role: "agent", text: data.answer }]);
    } catch {
      const answer = fallbackAnswers[Math.floor(Math.random() * fallbackAnswers.length)];
      setMessages([...nextMessages, { role: "agent", text: answer }]);
    }
  }

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-panel dark:border-white/10 dark:bg-white/10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">AI-Агент</p>
          <h3 className="mt-2 text-2xl font-black text-ink dark:text-white">Консультации, FAQ и история диалогов</h3>
        </div>
        <Bot className="h-10 w-10 text-violetpulse dark:text-violet-300" />
      </div>

      <div className="mt-5 max-h-96 space-y-3 overflow-y-auto rounded-lg border border-ink/10 bg-[#f7f7f0] p-4 dark:border-white/10 dark:bg-black/30">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[86%] rounded-lg px-4 py-3 text-sm leading-6 ${
              message.role === "user"
                ? "ml-auto bg-ink text-white dark:bg-white dark:text-ink"
                : "bg-white text-ink shadow-sm dark:bg-white/10 dark:text-white"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          className="h-12 min-w-0 flex-1 rounded-lg border border-ink/10 bg-white px-4 font-medium text-ink outline-none transition focus:border-leaf dark:border-white/10 dark:bg-black/30 dark:text-white"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") void sendMessage();
          }}
          aria-label="Сообщение AI-агенту"
        />
        <button
          className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-leaf text-white transition hover:-translate-y-0.5 hover:bg-ink"
          type="button"
          onClick={() => void sendMessage()}
          aria-label="Отправить сообщение"
          title="Отправить"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-mint px-3 py-2 text-sm font-bold text-leaf dark:bg-white/10 dark:text-mint">
        <Sparkles className="h-4 w-4" />
        Чаты сохраняются локально и могут синхронизироваться с backend.
      </div>
    </div>
  );
}
