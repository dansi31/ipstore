
const sections = [
  {
    title: "Приложения",
    description: "Каталог, добавление и редактирование приложений.",
    icon: "📱",
    href: "/admin/apps"
  },
  {
    title: "IPA-файлы",
    description: "Загрузка и управление файлами приложений.",
    icon: "📦",
    href: "/admin/uploads"
  },
  {
    title: "Версии",
    description: "История версий и обновления приложений.",
    icon: "🔄",
    href: "/admin/versions"
  },
  {
    title: "Настройки",
    description: "Основные параметры iPStore.",
    icon: "⚙️",
    href: "/admin/settings"
  }
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-10 text-[#1d1d1f]">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <a href="/" className="text-xl font-bold">
              <span className="text-blue-600">iP</span>Store
            </a>
            <h1 className="mt-5 text-3xl font-bold">Панель управления</h1>
            <p className="mt-2 text-gray-500">
              Центр управления магазином приложений.
            </p>
          </div>
          <a href="/" className="rounded-full bg-white px-5 py-3 text-sm shadow-sm">
            Открыть сайт →
          </a>
        </header>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Приложения", value: "—" },
            { label: "IPA-файлы", value: "—" },
            { label: "Загрузки", value: "—" },
            { label: "Версии", value: "—" }
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-gray-200 bg-white p-6">
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="mt-3 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        <h2 className="mb-5 mt-12 text-2xl font-bold">Разделы управления</h2>

        <section className="grid gap-5 sm:grid-cols-2">
          {sections.map((section) => (
            <a
              key={section.title}
              href={section.href}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-3xl">{section.icon}</div>
              <h3 className="mt-4 text-xl font-bold">{section.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                {section.description}
              </p>
              <p className="mt-5 text-sm font-semibold text-blue-600">
                Открыть раздел →
              </p>
            </a>
          ))}
        </section>

        <p className="mt-10 text-center text-xs text-gray-400">
          iPStore Administration · Панель пока работает в демонстрационном режиме
        </p>
      </div>
    </main>
  );
}
