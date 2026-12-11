
const versions = [
  {
    app: "Telegram",
    version: "11.5.2",
    date: "Демо-запись",
    notes: "Текущая версия в каталоге"
  },
  {
    app: "YouTube",
    version: "20.1.4",
    date: "Демо-запись",
    notes: "Текущая версия в каталоге"
  },
  {
    app: "Spotify",
    version: "9.0.1",
    date: "Демо-запись",
    notes: "Текущая версия в каталоге"
  }
];

export default function AdminVersionsPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-10 text-[#1d1d1f]">
      <div className="mx-auto max-w-5xl">
        <a href="/admin/dashboard" className="text-sm text-blue-600">
          ← Панель управления
        </a>

        <h1 className="mt-6 text-3xl font-bold">История версий</h1>
        <p className="mt-2 text-gray-500">
          Версии приложений и информация об обновлениях.
        </p>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold">Добавление версии</h2>
          <p className="mt-2 text-sm text-gray-500">
            Форма сохранения версий будет подключена к базе данных.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input disabled placeholder="Название приложения" className="rounded-xl border p-3" />
            <input disabled placeholder="Номер версии" className="rounded-xl border p-3" />
            <textarea disabled placeholder="Описание изменений" className="rounded-xl border p-3 sm:col-span-2" rows={3} />
          </div>
          <button disabled className="mt-4 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white opacity-50">
            Сохранить версию
          </button>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold">Список версий</h2>

          <div className="mt-5 space-y-3">
            {versions.map((item, index) => (
              <div key={`${item.app}-${index}`} className="rounded-xl bg-gray-50 p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-bold">{item.app}</h3>
                  <span className="text-sm text-blue-600">v{item.version}</span>
                </div>
                <p className="mt-2 text-sm text-gray-500">{item.notes}</p>
                <p className="mt-2 text-xs text-gray-400">{item.date}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
