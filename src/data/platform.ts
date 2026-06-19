import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  FileCode2,
  Gamepad2,
  Lightbulb,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  WandSparkles,
} from "lucide-react";

export const owner = {
  name: "Тамерлан Сапыбек",
  role: "Основатель Personal AI Platform",
  location: "Kazakhstan",
  focus: "AI, сайты, MVP, автоматизация и цифровые продукты",
  skills: [
    "Создание сайтов",
    "AI-боты и ассистенты",
    "MVP-проектирование",
    "Автоматизация бизнес-процессов",
    "Frontend и продуктовый дизайн",
  ],
  projects: [
    "AgroLoan AI Auditor",
    "AI-боты для консультаций",
    "Персональные веб-платформы",
  ],
};

export const services = [
  {
    title: "Создание сайтов",
    description: "Лендинги, портфолио, сервисные страницы и продуктовые MVP для публикации в соцсетях и на площадках.",
    icon: FileCode2,
    tag: "Web",
  },
  {
    title: "Создание AI-ботов",
    description: "Чат-боты, помощники, FAQ-агенты и консультационные сценарии для клиентов.",
    icon: Bot,
    tag: "AI",
  },
  {
    title: "Разработка MVP",
    description: "Быстрая сборка первой версии продукта с понятной логикой, презентацией и демонстрацией.",
    icon: Rocket,
    tag: "Startup",
  },
  {
    title: "Консультации",
    description: "Разбор идеи, архитектуры, технологий, публикации и дальнейшего плана роста.",
    icon: MessagesSquare,
    tag: "Strategy",
  },
  {
    title: "Автоматизация бизнеса",
    description: "Упрощение повторяющихся задач, отчетов, заявок, уведомлений и внутренних процессов.",
    icon: BriefcaseBusiness,
    tag: "Business",
  },
];

export const profile = {
  firstName: "Тамерлан",
  lastName: "Сапыбек",
  age: 18,
  gender: "Мужской",
  domain: "IT, AI и цифровые продукты",
  activityLevel: 78,
  achievements: [
    "Первый вход",
    "Генератор идей",
    "Первая заявка",
    "AI Explorer",
  ],
};

export const achievements = [
  { title: "Первый вход", xp: 50, icon: Sparkles },
  { title: "100 сообщений AI", xp: 600, icon: BrainCircuit },
  { title: "Первая заявка", xp: 120, icon: BriefcaseBusiness },
  { title: "Генератор идей", xp: 240, icon: Lightbulb },
  { title: "VIP пользователь", xp: 1200, icon: Trophy },
];

export const dailyTasks = [
  "Задать AI-агенту 3 вопроса по проекту",
  "Сформировать одну MVP-идею",
  "Обновить профиль и сферу деятельности",
  "Решить один Code Challenge",
];

export const games = [
  {
    title: "AI Quiz",
    description: "Викторина по IT и AI с XP-наградами.",
    icon: BrainCircuit,
  },
  {
    title: "Startup Builder",
    description: "Сборка стартап-идеи и AI-оценка потенциала.",
    icon: WandSparkles,
  },
  {
    title: "Code Challenge",
    description: "Короткие задачи по программированию для роста навыков.",
    icon: Code2,
  },
  {
    title: "Business Simulator",
    description: "Симулятор решений для развития цифрового бизнеса.",
    icon: Gamepad2,
  },
];

export const requests = [
  {
    title: "AI-бот для консультаций",
    client: "Online School",
    status: "Новая",
    priority: "Высокий",
  },
  {
    title: "MVP сервиса заявок",
    client: "Local Startup",
    status: "В работе",
    priority: "Средний",
  },
  {
    title: "Лендинг для эксперта",
    client: "Personal Brand",
    status: "Выполнена",
    priority: "Нормальный",
  },
];

export const analytics = [
  { label: "Пользователи", value: "1 248", trend: "+18%" },
  { label: "Заявки", value: "64", trend: "+9%" },
  { label: "AI-запросы", value: "8 920", trend: "+31%" },
  { label: "Активность", value: "78%", trend: "+12%" },
];

export const securityItems = [
  "Google OAuth 2.0",
  "JWT в httpOnly cookie",
  "Защита API-роутов",
  "XSS-фильтрация пользовательского текста",
  "SQL Injection защита через параметры PostgreSQL",
  "Антиспам и лимит запросов",
  "Серверное хранение OpenAI/Gemini ключей",
];

export const adminModules = [
  { title: "Пользователи", value: "1 248", icon: Users },
  { title: "Заявки", value: "64", icon: BriefcaseBusiness },
  { title: "Статистика", value: "4 метрики", icon: Trophy },
  { title: "Активность AI", value: "8 920 запросов", icon: Bot },
  { title: "Безопасность", value: "7 правил", icon: ShieldCheck },
];
