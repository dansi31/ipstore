
export default function AdminPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f7] px-5">
      <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <a href="/" className="text-xl font-bold">
          <span className="text-blue-600">iP</span>Store
        </a>

        <div className="mt-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
            🔐
          </div>

          <h1 className="text-3xl font-bold">Администратор</h1>
          <p className="mt-2 text-sm text-gray-500">
            Вход в панель управления iPStore.
          </p>
        </div>

        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Логин
            </label>
            <input
              type="text"
              autoComplete="username"
              placeholder="Логин администратора"
              disabled
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Пароль
            </label>
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Пароль администратора"
              disabled
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3"
            />
          </div>

          <button
            type="button"
            disabled
            className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white opacity-50"
          >
            Вход пока не подключён
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          Доступ только для владельца iPStore.
        </p>

        <a
          href="/"
          className="mt-6 block text-center text-sm text-blue-600"
        >
          ← Вернуться в каталог
        </a>
      </div>
    </main>
  );
}
