import { AIAgentPanel } from "@/components/AIAgentPanel";
import { GoogleAuthPanel } from "@/components/GoogleAuthPanel";
import { IdeaGeneratorPanel } from "@/components/IdeaGeneratorPanel";
import { ProductPreview } from "@/components/ProductPreview";
import { RequestBoard } from "@/components/RequestBoard";
import { SectionHeader } from "@/components/SectionHeader";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  achievements,
  adminModules,
  analytics,
  dailyTasks,
  games,
  owner,
  profile,
  securityItems,
  services,
} from "@/data/platform";
import {
  ArrowRight,
  Chrome,
  Coins,
  Github,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-ink/82 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Главная навигация">
          <a className="flex items-center gap-3" href="#top">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-leaf font-black text-white">AI</span>
            <span className="leading-tight">
              <span className="block text-sm font-black uppercase tracking-[0.16em] text-mint">Personal</span>
              <span className="block text-lg font-black text-white">AI Platform</span>
            </span>
          </a>
          <div className="hidden items-center gap-6 text-sm font-bold text-white/78 lg:flex">
            <a href="#services" className="transition hover:text-mint">Услуги</a>
            <a href="#agent" className="transition hover:text-mint">AI-агент</a>
            <a href="#profile" className="transition hover:text-mint">Профиль</a>
            <a href="#admin" className="transition hover:text-mint">Админка</a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              className="hidden h-11 items-center gap-2 rounded-lg bg-mint px-4 font-black text-ink transition hover:-translate-y-0.5 sm:inline-flex"
              href="#auth"
            >
              <Chrome className="h-5 w-5" />
              Войти
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="hero-shell flex min-h-[82vh] items-center pt-20">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-lg bg-white/10 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-mint ring-1 ring-white/15">
              Автор проекта: {owner.name}
            </p>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Personal AI Platform
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              Веб-платформа персональных IT-услуг с AI-агентом, Google OAuth, профилями, заявками,
              геймификацией и админ-панелью для масштабирования в экосистему.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-mint px-6 font-black text-ink transition hover:-translate-y-0.5"
                href="#services"
              >
                Смотреть услуги
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 font-black text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                href="#agent"
              >
                Открыть AI-агента
                <Sparkles className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Превью платформы">
        <ProductPreview />
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Главная страница"
          title="Услуги для людей, проектов и малого бизнеса"
          description="Платформа показывает понятный набор услуг и ведет клиента от первого интереса до заявки и консультации с AI."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border border-ink/10 bg-white p-5 shadow-panel transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/10"
            >
              <service.icon className="h-8 w-8 text-leaf dark:text-mint" />
              <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-violetpulse dark:text-violet-300">{service.tag}</p>
              <h3 className="mt-2 text-xl font-black text-ink dark:text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-white/65">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="auth" className="bg-white/58 py-20 dark:bg-black/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Авторизация"
            title="Google OAuth и обязательная анкета"
            description="ТЗ требует вход только через Google. После первого входа профиль дополняется анкетой, а серверная часть отвечает за токены и безопасность."
          />
          <GoogleAuthPanel />
        </div>
      </section>

      <section id="profile" className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">Личный кабинет</p>
          <div className="mt-5 flex items-center gap-4">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-xl bg-ink text-3xl font-black text-white dark:bg-white dark:text-ink">
              {profile.firstName[0]}
            </div>
            <div>
              <h2 className="text-2xl font-black text-ink dark:text-white">
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="mt-1 text-ink/60 dark:text-white/60">{profile.domain}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <ProfileFact label="Возраст" value={`${profile.age}`} />
            <ProfileFact label="Пол" value={profile.gender} />
            <ProfileFact label="Активность" value={`${profile.activityLevel}%`} />
          </div>
          <div className="mt-6 h-3 rounded-full bg-ink/10 dark:bg-white/10">
            <div className="h-full rounded-full bg-leaf" style={{ width: `${profile.activityLevel}%` }} />
          </div>
        </div>

        <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violetpulse dark:text-violet-300">Геймификация</p>
          <h2 className="mt-3 text-2xl font-black text-ink dark:text-white">XP, уровни, достижения и AI Coins</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="flex items-center gap-3 rounded-lg border border-ink/10 p-3 dark:border-white/10">
                <achievement.icon className="h-6 w-6 text-flame" />
                <div className="min-w-0 flex-1">
                  <p className="font-black text-ink dark:text-white">{achievement.title}</p>
                  <p className="text-sm text-ink/55 dark:text-white/55">{achievement.xp} XP</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-mint p-4 text-leaf dark:bg-white/10 dark:text-mint">
            <div className="flex items-center gap-2 font-black">
              <Coins className="h-5 w-5" />
              Внутренняя валюта: AI Coins
            </div>
            <p className="mt-2 text-sm leading-6">Монеты выдаются за ежедневные задания, AI-активность и прохождение мини-игр.</p>
          </div>
        </div>
      </section>

      <section id="agent" className="bg-[#edf5ef] py-20 dark:bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <AIAgentPanel />
          <aside className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">AI Digital Twin</p>
            <h2 className="mt-3 text-2xl font-black text-ink dark:text-white">Цифровая версия владельца</h2>
            <p className="mt-4 leading-7 text-ink/70 dark:text-white/70">
              AI знает навыки, услуги, проекты и опыт владельца платформы, чтобы отвечать клиентам в стиле личного консультанта.
            </p>
            <div className="mt-5 space-y-4">
              <TwinBlock title="Навыки" items={owner.skills} />
              <TwinBlock title="Проекты" items={owner.projects} />
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Система заявок"
          title="Новая, в работе, выполнена"
          description="Заявки группируются по статусам, чтобы владелец и администратор видели текущую нагрузку и историю работы."
        />
        <RequestBoard />
      </section>

      <section id="admin" className="bg-white/58 py-20 dark:bg-black/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Панель администратора"
            title="Пользователи, заявки, статистика и активность AI"
            description="Админ-панель показывает ключевые модули системы и может расширяться до полноценной операционной консоли."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {adminModules.map((module) => (
              <article key={module.title} className="rounded-xl border border-ink/10 bg-white p-5 shadow-panel dark:border-white/10 dark:bg-white/10">
                <module.icon className="h-7 w-7 text-violetpulse dark:text-violet-300" />
                <p className="mt-5 text-sm font-bold text-ink/55 dark:text-white/55">{module.title}</p>
                <h3 className="mt-1 text-2xl font-black text-ink dark:text-white">{module.value}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf dark:text-mint">Мини-игры</p>
          <h2 className="mt-3 text-2xl font-black text-ink dark:text-white">AI Quiz, Startup Builder, Code Challenge</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {games.map((game) => (
              <div key={game.title} className="rounded-lg border border-ink/10 p-4 dark:border-white/10">
                <game.icon className="h-6 w-6 text-flame" />
                <p className="mt-3 font-black text-ink dark:text-white">{game.title}</p>
                <p className="mt-2 text-sm leading-6 text-ink/60 dark:text-white/60">{game.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel dark:border-white/10 dark:bg-white/10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violetpulse dark:text-violet-300">Ежедневные задания</p>
          <h2 className="mt-3 text-2xl font-black text-ink dark:text-white">Награды: XP и AI Coins</h2>
          <div className="mt-5 space-y-3">
            {dailyTasks.map((task, index) => (
              <div key={task} className="flex items-center gap-3 rounded-lg border border-ink/10 p-3 dark:border-white/10">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mint font-black text-leaf dark:bg-white/10 dark:text-mint">
                  {index + 1}
                </span>
                <p className="font-semibold text-ink/75 dark:text-white/75">{task}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <IdeaGeneratorPanel />
      </section>

      <section className="bg-ink py-20 text-white dark:bg-black">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-mint">Безопасность и аналитика</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">JWT, защита API, антиспам и серверные AI-ключи</h2>
            <div className="mt-6 grid gap-2">
              {securityItems.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-3">
                  <ShieldCheck className="h-5 w-5 text-mint" />
                  <p className="font-semibold text-white/80">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {analytics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.08] p-5">
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-white/50">{metric.label}</p>
                <p className="mt-3 text-4xl font-black">{metric.value}</p>
                <p className="mt-2 font-black text-mint">{metric.trend}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-white py-8 dark:border-white/10 dark:bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-ink/60 dark:text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-semibold">Personal AI Platform · {owner.name}</p>
          <div className="flex flex-wrap gap-3">
            <a className="inline-flex items-center gap-2 transition hover:text-leaf dark:hover:text-mint" href="mailto:hello@example.com">
              <Mail className="h-4 w-4" />
              Email
            </a>
            <a className="inline-flex items-center gap-2 transition hover:text-leaf dark:hover:text-mint" href="#auth">
              <UserRound className="h-4 w-4" />
              Google OAuth
            </a>
            <a className="inline-flex items-center gap-2 transition hover:text-leaf dark:hover:text-mint" href="#top">
              <Github className="h-4 w-4" />
              Portfolio
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ProfileFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 p-3 dark:border-white/10">
      <p className="text-xs font-black uppercase tracking-[0.12em] text-ink/45 dark:text-white/45">{label}</p>
      <p className="mt-1 text-lg font-black text-ink dark:text-white">{value}</p>
    </div>
  );
}

function TwinBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-ink/10 p-4 dark:border-white/10">
      <p className="font-black text-ink dark:text-white">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-lg bg-mint px-3 py-2 text-sm font-bold text-leaf dark:bg-white/10 dark:text-mint">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
