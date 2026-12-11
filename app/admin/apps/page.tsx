
const demoApps = [
  { name: "Telegram", version: "11.5.2", category: "Социальные сети", status: "В каталоге" },
  { name: "YouTube", version: "20.1.4", category: "Развлечения", status: "В каталоге" },
  { name: "Spotify", version: "9.0.1", category: "Музыка", status: "В каталоге" }
];

export default function AdminAppsPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] p-5 text-[#1d1d1f] md:p-10">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <a href="/" className="text-xl font-bold">
              <span className="text-blue-600">iP</span>Store
            </a>
            <h1 className="mt-5 text-3xl font-bold">Управление приложениями</h1>
            <p className="mt-2 text-sm text-gray-500">
              Административный раздел каталога.
            </p>
          </div>
          <a href="/admin" className="rounded-full bg-white px-5 py-3 text-sm shadow-sm">
            ← Админ-панель
          </a>
        </header>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold">Добавление приложения</h2>
          <p className="mt-2 text-sm text-gray-500">
            Форма добавления будет подключена к базе данных на следующем этапе.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input disabled placeholder="Название приложения" className="rounded-xl border p-3" />
            <input disabled placeholder="Категория" className="rounded-xl border p-3" />
            <input disabled placeholder="Номер версии" className="rounded-xl border p-3" />
            <input disabled placeholder="Описание" className="rounded-xl border p-3" />
          </div>

          <button disabled className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white opacity-50">
            Добавить приложение — скоро
          </button>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold">Приложения в каталоге</h2>

          <div className="mt-5 space-y-3">
            {demoApps.map((app) => (
              <div key={app.name} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 p-4">
                <div>
                  <h3 className="font-semibold">{app.name}</h3>
                  <p className="text-sm text-gray-500">{app.category} · v{app.version}</p>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
