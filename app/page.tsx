
const apps = [
  {
    name: "Telegram",
    category: "Социальные сети",
    description: "Общение, звонки и обмен файлами.",
    icon: "✈️",
    version: "11.5.2"
  },
  {
    name: "YouTube",
    category: "Развлечения",
    description: "Видео, музыка и любимые каналы.",
    icon: "▶️",
    version: "20.1.4"
  },
  {
    name: "Spotify",
    category: "Музыка",
    description: "Музыка и подкасты.",
    icon: "🎵",
    version: "9.0. alemán"
  },
  {
    name: "Instagram",
    category: "Социальные сети",
    description: "Фото, видео и истории.",
    icon: "📸",
    version: "375.0"
  },
  {
    name: "Notion",
    category: "Продуктивность",
    description: "Заметки, документы и задачи.",
    icon: "📝",
    version: "1.20"
  },
  {
    name: "Google Maps",
    category: "Навигация",
    description: "Карты и маршруты.",
    icon: "🗺️",
    version: "25.1"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-blue-600">iP</span>Store
          </a>
          <a
            href="/admin"
            className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium hover:bg-gray-200"
          >
            Админ-панель
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 px-7 py-12 text-white md:px-12 md:py-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Добро пожаловать
          </p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">
            Твои приложения. В одном месте.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-blue-100">
            Исследуй каталог iPStore и находи приложения для своих устройств.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-blue-600">КАТАЛОГ</p>
            <h2 className="mt-1 text-3xl font-bold">Популярные приложения</h2>
          </div>
          <span className="text-sm text-gray-500">
            Коллекция iPStore
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <article
              key={app.name}
              className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-3xl">
                  {app.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold">{app.name}</h3>
                  <p className="text-sm text-gray-500">{app.category}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {app.description}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-500">
                  Версия {app.version}
                </span>
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  Подробнее
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white px-5 py-8 text-center text-sm text-gray-500">
        © 2026 iPStore. Все права защищены.
      </footer>
    </main>
  );
}
