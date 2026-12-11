
const settings = [
  {
    title: "Название магазина",
    description: "iPStore",
    icon: "🏪"
  },
  {
    title: "Публичный каталог",
    description: "Настройки отображения приложений.",
    icon: "📱"
  },
  {
    title: "Хранилище файлов",
    description: "Подключение защищённого хранилища IPA.",
    icon: "☁️"
  },
  {
    title: "Apple ID",
    description: "Настройка поддерживаемых интеграций Apple.",
    icon: ""
  },
  {
    title: "Безопасность",
    description: "Пароль администратора и управление сессиями.",
    icon: "🔐"
  }
];

export default function AdminSettingsPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-10 text-[#1d1d1f]">
      <div className="mx-auto max-w-5xl">
        <a href="/admin/dashboard" className="text-sm text-blue-600">
          ← Панель управления
        </a>

        <h1 className="mt-6 text-3xl font-bold">Настройки iPStore</h1>
        <p className="mt-2 text-gray-500">
          Основные параметры и конфигурация магазина.
        </p>

        <section className="mt-8 space-y-4">
          {settings.map((setting) => (
            <div
              key={setting.title}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-2xl">
                {setting.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="font-bold">{setting.title}</h2>
                <p className="mt-1 text-sm text-gray-500">
                  {setting.description}
                </p>
              </div>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-500">
                Скоро
              </span>
            </div>
          ))}
        </section>

        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h2 className="font-bold text-blue-900">Информация</h2>
          <p className="mt-2 text-sm leading-6 text-blue-800">
            Настройки станут доступны после подключения базы данных,
            авторизации администратора и файлового хранилища.
          </p>
        </div>
      </div>
    </main>
  );
}
