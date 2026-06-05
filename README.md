[![Build Status](https://github.com/AleksandrMuzhev/ahj-top-tasks/actions/workflows/web.yml/badge.svg)](https://github.com/AleksandrMuzhev/ahj-top-tasks/actions/workflows/web.yml)

# TOP Tasks - Трекер задач

Менеджер задач с возможностью закрепления и фильтрации.

## Функциональность

- Добавление задач по нажатию Enter
- Валидация пустого поля (сообщение об ошибке)
- Закрепление/открепление задач (кнопка-булавка)
- Фильтрация задач в реальном времени (по началу названия)
- Закреплённые задачи отображаются в отдельном блоке и не участвуют в фильтрации
- Подсчёт количества задач в каждом блоке
- Сообщения при отсутствии задач

## Технологии

- JavaScript (ES6)
- Webpack
- HTML5/CSS3
- GitHub Actions (CI/CD)

## Установка и запуск

```bash
# Клонирование репозитория
git clone https://github.com/AleksandrMuzhev/ahj-top-tasks.git

# Установка зависимостей
cd ahj-top-tasks
yarn install

# Запуск в режиме разработки
yarn start

# Сборка production версии
yarn build
```

## Деплой

Проект автоматически деплоится на GitHub Pages через GitHub Actions при пуше в ветку `main`.

## Ссылки

- [GitHub Pages](https://ВАШ_ЛОГИН.github.io/ahj-top-tasks/)
- [Репозиторий](https://github.com/ВАШ_ЛОГИН/ahj-top-tasks)