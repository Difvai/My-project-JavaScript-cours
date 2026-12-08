# Lyapidevskii: форма авторизации

Сквозной проект по JavaScript. Сделал одну форму входа в трёх вариантах. Они выглядят и работают одинаково, но запускаются отдельно.

## Структура репозитория

| Папка | Этап | Технологии |
|---|---|---|
| [native](native/README.md) | 1. Нативная версия | HTML, CSS, JavaScript |
| [with-infrastructure](with-infrastructure/README.md) | 2. Инфраструктура | TypeScript, Vite, npm, Oxlint, Prettier, тесты |
| [framework/my-app](framework/my-app/README.md) | 3. React | React, TypeScript, Vite, тесты компонентов |

## Тестовый вход

- Электронная почта: `student@example.com`
- Пароль: `Demo1234`

Форма проверяет введённые данные, показывает ошибки, позволяет сохранить состояние входа и выйти из аккаунта. При наличии галочки сессия сохраняется в localStorage, иначе в sessionStorage. Пароль не сохраняется. Кнопки Google и Apple являются демонстрационными, настоящего подключения OAuth и сервера нет.

## Запуск

### Нативная версия

Открыть `native/index.html` в браузере. Для запуска через локальный сервер:

```sh
cd native
python3 -m http.server 8000
```

Открыть http://localhost:8000.

### Инфраструктурная версия

```sh
cd with-infrastructure
nvm use
npm install
npm run serve
```

### React-версия

```sh
cd framework/my-app
nvm use
npm install
npm run serve
```

Для двух последних этапов нужен Node.js 24.22.0 и npm 11.19.1. Vite выводит адрес формы в терминале. Проверка типов: `npm run typecheck`; сборка: `npm run build`; проверка качества: `npm run lint`; тесты: `npm test`.

В README каждой версии отдельно объяснён выбор технологий и даны ответы на вопросы из задания.
