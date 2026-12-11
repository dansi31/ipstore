
"use client";

import { useMemo, useState } from "react";

const apps = [
  { name: "Telegram", category: "Социальные сети", description: "Общение, звонки и обмен файлами.", icon: "✈️", version: "11.5.2" },
  { name: "YouTube", category: "Развлечения", description: "Видео, музыка и любимые каналы.", icon: "▶️", version: "20.1.4" },
  { name: "Spotify", category: "Музыка", description: "Музыка и подкасты.", icon: "🎵", version: "9.0.1" },
  { name: "Instagram", category: "Социальные сети", description: "Фото, видео и истории.", icon: "📸", version: "375.0" },
  { name: "Notion", category: "Продуктивность", description: "Заметки, документы и задачи.", icon: "📝", version: "1.20" },
  { name: "Google Maps", category: "Навигация", description: "Карты и маршруты.", icon: "🗺️", version: "25.1" },
  { name: "Shazam", category: "Музыка", description: "Узнавай музыку вокруг себя.", icon: "🎧", version: "18.0" },
  { name: "CapCut", category: "Фото и видео", description: "Редактирование видео.", icon: "🎬", version: "14.0" },
  { name: "Pinterest", category: "Социальные сети", description: "Идеи и вдохновение.", icon: "📌", version: "13.0" }
];

const categories = [
  "Все",
  "Социальные сети",
  "Развлечения",
  "Музыка",
  "Продуктивность",
  "Навигация",
  "Фото и видео"
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все");

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const matchesSearch =
        app.name.toLowerCase().includes(search.toLowerCase()) ||
        app.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "Все" || app.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <main className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-blue-600">iP</span>Store
          </a>
          <a href="/admin" className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium hover:bg-gray-200">
            Админ-панель
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 px-7 py-12 text-white md:px-12 md:py-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Добро пожаловать в iPStore
          </p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">
            Твои приложения. В одном месте.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-blue-100">
            Исследуй каталог и находи приложения для своих устройств Apple.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-7">
          <h2 className="text-3xl font-bold">Каталог приложений</h2>
          <p className="mt-2 text-gray-500">Найди нужное приложение в iPStore.</p>
        </div>

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск приложений..."
          className="mb-5 w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition ${
                category === item
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mb-5 text-sm text-gray-500">
          Найдено приложений: {filteredApps.length}
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => (
            <article
              key={app.name}
              className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-3xl">
                  {app.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{app.name}</h3>
                  <p className="text-sm text-gray-500">{app.category}</p>
                  <p className="mt-2 text-sm text-gray-600">{app.description}</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-500">Версия {app.version}</span>
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  Подробнее
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredApps.length === 0 && (
          <div className="rounded-2xl bg-white px-5 py-12 text-center">
            <p className="text-lg font-semibold">Ничего не найдено</p>
            <p className="mt-2 text-sm text-gray-500">
              Попробуй изменить запрос или выбрать другую категорию.
            </p>
          </div>
        )}
      </section>

      <footer className="border-t border-gray-200 bg-white px-5 py-8 text-center text-sm text-gray-500">
        © 2026 iPStore. Все права защищены.
      </footer>
    </main>
  );
}
