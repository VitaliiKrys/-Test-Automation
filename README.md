# Лабораторна робота № 8 — варіант 9
Page Object Model, фікстури, збережений стан автентифікації та Faker.
Рефакторинг 11 основних тестів ЛР6 і 17 тестів ЛР7; 2 показові checkout-сценарії і 3 індивідуальні сценарії. Разом 33 регресійних тести + 1 setup.
## Запуск у Windows (CMD)
Встановіть Node.js 20+. Відкрийте CMD у цій папці.
```cmd
npm install
npx playwright install chromium
npm run typecheck
npm run test:list
npm test
npm run test:parallel
npm run report
```
В PowerShell використовуйте npm.cmd і npx.cmd. Варіант 9 окремо: npm run test:variant9.
Для повторного вимірювання: npm run measure. Дані до рефакторингу взяті з архівів лабораторних 6 і 7.
Паралельний запуск: 4 воркери, 5 повторів на тест (165 регресійних виконань; setup обліковується окремо). Скріншоти CMD та HTML-звіту вставити у Word-звіт.
Публічний стенд /iframe іноді має редактор лише для читання: тест тоді буде skipped із поясненням; для перевірки редагування потрібен сумісний стенд, де редактор активний. Публічний /download залежить від доступних файлів. Для локальних стендів можна перед запуском встановити в CMD set SAUCE_URL=http://localhost:3000 або set INTERNET_URL=http://localhost:3001.
Навмисно помилковий тест і експерименти очікування ЛР6 відокремлені від регресії. Запуск:
```cmd
npx playwright test --config=playwright.diagnostic.config.ts failing.spec.ts
npx playwright test --config=playwright.diagnostic.config.ts waiting.spec.ts
```
## GitHub
У клонованому репозиторії перевірити git status. Переключитися на наявну гілку git switch lab8 або створити її git switch -c lab8. Якщо гілка лише віддалена: git fetch origin, git switch --track origin/lab8. Скопіювати файли цього проєкту до кореня потрібної гілки, не копіювати .git, node_modules, .auth або звіти прогонів. Потім:
```cmd
git add .
git commit -m "Lab 8 variant 9: POM and fixtures"
git push -u origin lab8
```
Для нового репозиторію спершу git init та git remote add origin URL. У звіт вставити реальне посилання.
