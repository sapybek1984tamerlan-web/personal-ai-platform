import { requests } from "@/data/platform";
import { CheckCircle2, Clock3, PlayCircle } from "lucide-react";

const statusStyles: Record<string, string> = {
  Новая: "bg-skyglass text-blue-800 dark:bg-blue-500/20 dark:text-blue-200",
  "В работе": "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",
  Выполнена: "bg-mint text-leaf dark:bg-emerald-500/20 dark:text-emerald-200",
};

const statusIcons = {
  Новая: Clock3,
  "В работе": PlayCircle,
  Выполнена: CheckCircle2,
};

export function RequestBoard() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {requests.map((request) => {
        const Icon = statusIcons[request.status as keyof typeof statusIcons];
        return (
          <article
            key={request.title}
            className="rounded-xl border border-ink/10 bg-white p-5 shadow-panel dark:border-white/10 dark:bg-white/10"
          >
            <div className="flex items-center justify-between gap-3">
              <span className={`inline-flex items-center gap-2 rounded-lg px-3 py-1 text-sm font-black ${statusStyles[request.status]}`}>
                <Icon className="h-4 w-4" />
                {request.status}
              </span>
              <span className="text-sm font-bold text-ink/50 dark:text-white/50">{request.priority}</span>
            </div>
            <h3 className="mt-5 text-xl font-black text-ink dark:text-white">{request.title}</h3>
            <p className="mt-2 text-ink/60 dark:text-white/60">{request.client}</p>
          </article>
        );
      })}
    </div>
  );
}
