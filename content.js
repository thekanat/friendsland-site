/*
  FRIENDSLAND CONTENT
  Здесь можно менять тексты, IP, версию и данные страниц.
  Не нужно редактировать app.js или style.css, чтобы обновить обычный текст.
*/
window.FRIENDSLAND_CONTENT = {
  title: "Friendsland",
  tagline: "Небольшой Minecraft-проект, созданный игроками.",
  minecraftVersion: "Minecraft 1.20.1",
  loader: "Forge 47.4.32",
  serverIp: "", // Впиши сюда IP, когда будешь готов его публиковать.
  pages: {
    home: {
      label: "WELCOME NOTE",
      footer: "FRIENDSLAND · START HERE",
      title: "Friendsland — мир, созданный игроками.",
      description: "Небольшой Minecraft-проект, созданный игроками. Исследуй мир, знакомься с правилами и заглядывай в записи о сборке.",
      photoCaption: "первая страница Friendsland из скетчбука",
      photoSrc: "assets/friendsland-first-note.jpg",
      photoAlt: "Рисунок герба Friendsland и рукописное приветствие на странице скетчбука"
    },
    spawn: {
      label: "FIRST STOP · СПАВН",
      footer: "02 · SPAWN",
      title: "Спавн",
      description: "Место, с которого начинается путешествие по Friendsland.",
      coordinates: "Будут добавлены",
      landmarks: "Скоро на карте",
      note: "Когда подготовим карту, здесь появятся координаты и правила безопасной зоны спавна."
    },
    rules: {
      label: "SERVER ETIQUETTE · ПРАВИЛА",
      footer: "03 · RULES",
      title: "Правила сервера",
      description: "Здесь будут опубликованы правила Friendsland: поведение игроков, PvP, территории, рейды и наказания.",
      note: "Раздел пока в разработке. Добавим сюда окончательную редакцию правил после утверждения."
    },
    modpack: {
      label: "MODPACK FIELD NOTES",
      footer: "04 · MODPACK",
      title: "Сборка",
      description: "Все детали, необходимые для входа на сервер, будут собраны на этой странице.",
      downloadUrl: "", // Добавь ссылку на архив сборки, когда он будет готов.
      note: "Ссылка на сборку появится после финальной проверки файлов."
    },
    news: {
      label: "LATEST NOTES · НОВОСТИ",
      footer: "05 · NEWS",
      title: "Новости",
      items: [
        {
          date: "27.12.2026",
          title: "Сайт Friendsland открыт",
          text: "У проекта появился собственный сайт. Здесь будут публиковаться правила, информация о сборке и новости сервера."
        }
      ]
    }
  }
};
