# Лабораторная работа 8 - Основы Node.js

Этот проект содержит решения для лабораторной работы по Node.js.

## Структура проекта

-   `first_steps.js`: Использование `.env` файла.
-   `os/`: Задания, связанные с модулем `OS`.
-   `fs_task/`: Реализация синхронных и асинхронных операций с файловой системой.
-   `modules/`: Кастомные модули (сортировщик строк, загрузчик данных, обертка для файловой системы).
-   `bcrypt_task.js`: Демонстрация хеширования паролей с помощью `bcrypt`.
-   `use.js`: Демонстрация использования кастомных модулей.
-   `env_check.js`: Скрипт для проверки режимов окружения.
-   `start_all.js`: Скрипт для запуска всех заданий лабораторной работы.

## Как запустить проект

1.  **Установка зависимостей**:

    ```bash
    npm install
    ```

2.  **Запуск всех заданий**:

    Для запуска всех заданий лабораторной работы используйте команду:

    ```bash
    npm start
    ```

    Эта команда запустит `nodemon`, который будет следить за изменениями файлов и перезапускать все задания последовательно (`first_steps.js`, `os/index.js`, `bcrypt_task.js`, `use.js`).

3.  **Отдельные скрипты (для тестирования/отладки)**:
    *   **Bcrypt**:

        ```bash
        npm run bcrypt-test
        ```

## Созданные файлы и директории

-   `.env`, `.env.production`, `.env.development`, `.env.domain`: Файлы конфигурации переменных окружения.
-   `users/`: Директория, создаваемая при запуске `use.js`, содержит `names.txt` и `emails.txt`.

## .gitignore

Ниже представлено содержимое файла `.gitignore`, которое рекомендуется использовать для этого проекта:

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# Diagnostic reports (https://nodejs.org/api/report.html)
.report/

# Node.js
# dependencies
/node_modules
/.pnp
.pnp.js

# production
/build
/dist

# misc
.DS_Store
.env
.env.development
.env.production
.env.domain

# Editors and IDEs
.vscode
.idea
*.suo
*.ntvs
*.njsproj
*.sln
*.sw?

```
