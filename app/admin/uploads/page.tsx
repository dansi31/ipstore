
export default function AdminUploadsPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-10 text-[#1d1d1f]">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-xl font-bold">
          <span className="text-blue-600">iP</span>Store
        </a>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Файлы и загрузки</h1>
            <p className="mt-2 text-gray-500">
              Управление IPA-файлами приложений.
            </p>
          </div>
          <a href="/admin" className="rounded-full bg-white px-5 py-3 text-sm shadow-sm">
            ← Админ-панель
          </a>
        </div>

        <section className="mt-8 rounded-3xl border border-gray-200 bg-white p-7">
          <div className="text-4xl">📦</div>
          <h2 className="mt-4 text-xl font-bold">Загрузка IPA</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Здесь будет загрузка файлов приложений, привязка к версиям
            и управление доступностью загрузок.
          </p>

          <div className="mt-6 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-10 text-center">
            <div className="text-4xl">☁️</div>
            <p className="mt-3 font-semibold">Область загрузки файлов</p>
            <p className="mt-2 text-sm text-gray-500">
              Поддержка IPA будет подключена через защищённое хранилище.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Всего файлов</p>
              <p className="mt-2 text-2xl font-bold">0</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Занято места</p>
              <p className="mt-2 text-2xl font-bold">0 MB</p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold">Файлы в хранилище</h2>
          <p className="mt-3 text-sm text-gray-500">
            Пока файлов нет. После подключения хранилища здесь появятся
            названия, размеры, версии и даты загрузки.
          </p>
        </section>
      </div>
    </main>
  );
}
