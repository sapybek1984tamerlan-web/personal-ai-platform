import { Bot, CheckCircle2, CircleDollarSign, MessageSquareText, ShieldCheck } from "lucide-react";

const rows = [
  ["AI-бот для школы", "Новая", "AI оценка"],
  ["Лендинг эксперта", "В работе", "UX аудит"],
  ["MVP заявок", "Выполнена", "Отчет"],
];

export function ProductPreview() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/30 bg-white/85 p-4 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/10">
      <div className="flex items-center justify-between border-b border-ink/10 pb-3 dark:border-white/10">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">Live workspace</p>
          <h3 className="mt-1 text-lg font-black text-ink dark:text-white">Personal AI Platform</h3>
        </div>
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-flame" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-leaf" />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Metric icon={Bot} label="AI-запросы" value="8 920" />
        <Metric icon={CircleDollarSign} label="AI Coins" value="12 480" />
        <Metric icon={ShieldCheck} label="Защита" value="OAuth" />
      </div>

      <div className="mt-4 rounded-lg border border-ink/10 bg-[#f5f8f1] p-4 dark:border-white/10 dark:bg-black/30">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-5 w-5 text-violetpulse" />
          <p className="font-bold text-ink dark:text-white">AI Digital Twin</p>
        </div>
        <p className="mt-2 text-sm leading-6 text-ink/70 dark:text-white/70">
          Знаю услуги Тамерлана, проекты, опыт и помогаю клиенту выбрать формат работы.
        </p>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-ink/10 dark:border-white/10">
        {rows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-[1fr_92px_96px] gap-3 border-b border-ink/10 bg-white px-3 py-3 text-sm last:border-b-0 dark:border-white/10 dark:bg-white/5"
          >
            <span className="font-bold text-ink dark:text-white">{row[0]}</span>
            <span className="text-ink/60 dark:text-white/60">{row[1]}</span>
            <span className="inline-flex items-center gap-1 font-bold text-leaf dark:text-mint">
              <CheckCircle2 className="h-4 w-4" />
              {row[2]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

type MetricProps = {
  icon: typeof Bot;
  label: string;
  value: string;
};

function Metric({ icon: Icon, label, value }: MetricProps) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-3 dark:border-white/10 dark:bg-black/20">
      <Icon className="h-5 w-5 text-flame" />
      <p className="mt-3 text-2xl font-black text-ink dark:text-white">{value}</p>
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/50 dark:text-white/50">{label}</p>
    </div>
  );
}
