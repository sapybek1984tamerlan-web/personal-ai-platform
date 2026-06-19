"use client";

import { Chrome, LockKeyhole, UserRoundCheck } from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";

type FormState = {
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: "Мужской" | "Женский";
  domain: string;
  description: string;
  role: "worker" | "administrator" | "manager";
};

const defaultForm: FormState = {
  firstName: "Тамерлан",
  lastName: "Сапыбек",
  birthDate: "2008-02-06",
  gender: "Мужской",
  domain: "IT и AI",
  description: "Хочу создавать сайты, AI-ботов и MVP-продукты для клиентов.",
  role: "worker",
};

const roleLabels: Record<FormState["role"], string> = {
  worker: "Работник",
  administrator: "Администратор компании",
  manager: "Менеджер компании",
};

export function GoogleAuthPanel() {
  const [form, setForm] = useState(defaultForm);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  const googleUrl = `${apiUrl}/auth/google/start`;

  const age = useMemo(() => {
    if (!form.birthDate) return "не указан";
    const birth = new Date(form.birthDate);
    const today = new Date();
    let years = today.getFullYear() - birth.getFullYear();
    const monthDelta = today.getMonth() - birth.getMonth();
    if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birth.getDate())) years -= 1;
    return `${years} лет`;
  }, [form.birthDate]);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveStatus("saving");

    try {
      const response = await fetch(`${apiUrl}/api/profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Profile save failed");
      setSaveStatus("success");
    } catch {
      setSaveStatus("error");
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">Google OAuth</p>
        <h3 className="mt-3 text-2xl font-black text-ink dark:text-white">Вход только через Google</h3>
        <p className="mt-3 leading-7 text-ink/70 dark:text-white/70">
          После первого входа пользователь заполняет анкету. Сервер выдает JWT в защищенной cookie, а API-ключи AI остаются только на backend.
        </p>
        <a
          href={googleUrl}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-ink px-5 font-black text-white transition hover:-translate-y-0.5 hover:bg-leaf dark:bg-white dark:text-ink"
        >
          <Chrome className="h-5 w-5" />
          Продолжить через Google
        </a>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <SecurityPill icon={LockKeyhole} title="JWT + httpOnly" />
          <SecurityPill icon={UserRoundCheck} title="Анкета после входа" />
        </div>
      </div>

      <form className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10" onSubmit={(event) => void saveProfile(event)}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violetpulse dark:text-violet-300">Анкета</p>
            <h3 className="mt-3 text-2xl font-black text-ink dark:text-white">Первичное заполнение профиля</h3>
          </div>
          <div className="rounded-lg bg-mint px-4 py-2 text-sm font-black text-leaf dark:bg-white/10 dark:text-mint">{age}</div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Имя" value={form.firstName} onChange={(value) => setForm({ ...form, firstName: value })} />
          <Field label="Фамилия" value={form.lastName} onChange={(value) => setForm({ ...form, lastName: value })} />
          <Field label="Дата рождения" type="date" value={form.birthDate} onChange={(value) => setForm({ ...form, birthDate: value })} />
          <label className="block">
            <span className="text-sm font-bold text-ink/60 dark:text-white/60">Пол</span>
            <select
              className="mt-2 h-11 w-full rounded-lg border border-ink/10 bg-white px-3 font-semibold text-ink outline-none transition focus:border-leaf dark:border-white/10 dark:bg-black/30 dark:text-white"
              value={form.gender}
              onChange={(event) => setForm({ ...form, gender: event.target.value as FormState["gender"] })}
            >
              <option>Мужской</option>
              <option>Женский</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-bold text-ink/60 dark:text-white/60">Роль в компании</span>
            <select
              className="mt-2 h-11 w-full rounded-lg border border-ink/10 bg-white px-3 font-semibold text-ink outline-none transition focus:border-leaf dark:border-white/10 dark:bg-black/30 dark:text-white"
              value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value as FormState["role"] })}
            >
              <option value="worker">{roleLabels.worker}</option>
              <option value="administrator">{roleLabels.administrator}</option>
              <option value="manager">{roleLabels.manager}</option>
            </select>
          </label>
        </div>
        <div className="mt-4">
          <Field label="Сфера деятельности" value={form.domain} onChange={(value) => setForm({ ...form, domain: value })} />
        </div>
        <label className="mt-4 block">
          <span className="text-sm font-bold text-ink/60 dark:text-white/60">Дополнительное описание</span>
          <textarea
            className="mt-2 min-h-28 w-full resize-y rounded-lg border border-ink/10 bg-white px-3 py-3 font-medium text-ink outline-none transition focus:border-leaf dark:border-white/10 dark:bg-black/30 dark:text-white"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </label>
        <button
          className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-5 font-black text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
          type="submit"
          disabled={saveStatus === "saving"}
        >
          Сохранить профиль после Google-входа
        </button>
        {saveStatus !== "idle" && (
          <p
            className={`mt-3 rounded-lg px-3 py-2 text-sm font-bold ${
              saveStatus === "success"
                ? "bg-mint text-leaf dark:bg-white/10 dark:text-mint"
                : saveStatus === "error"
                  ? "bg-flame/10 text-flame"
                  : "bg-ink/10 text-ink/70 dark:bg-white/10 dark:text-white/70"
            }`}
          >
            {saveStatus === "success"
              ? "Анкета сохранена. Профиль готов для личного кабинета."
              : saveStatus === "error"
                ? "Сначала выполните вход через Google, затем сохраните анкету."
                : "Сохраняю анкету..."}
          </p>
        )}
      </form>
    </div>
  );
}

type FieldProps = {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
};

function Field({ label, type = "text", value, onChange }: FieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink/60 dark:text-white/60">{label}</span>
      <input
        className="mt-2 h-11 w-full rounded-lg border border-ink/10 bg-white px-3 font-semibold text-ink outline-none transition focus:border-leaf dark:border-white/10 dark:bg-black/30 dark:text-white"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

type SecurityPillProps = {
  icon: typeof LockKeyhole;
  title: string;
};

function SecurityPill({ icon: Icon, title }: SecurityPillProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-ink/10 px-3 py-2 text-sm font-bold text-ink/70 dark:border-white/10 dark:text-white/70">
      <Icon className="h-4 w-4 text-leaf dark:text-mint" />
      {title}
    </div>
  );
}
