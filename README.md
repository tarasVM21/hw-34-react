# Книга контактів · HW 34

[Відкрити застосунок](https://tarasvm21.github.io/hw-34-react/)

React 18, Redux Toolkit, React Redux, CSS Modules та MockAPI.

## Запуск

Встановіть Node.js 22, потім виконайте у папці проєкту

```sh
npm ci
npm start
```

Адреса ресурсу contacts задається у src/api.js. Для демонстрації використовуйте лише вигадані імена й номери. Тестовий ресурс спільний і доступний відвідувачам.

## Робота з даними

- fetchContacts отримує список через GET /contacts.
- addContact надсилає name та phone через POST /contacts.
- deleteContact видаляє запис через DELETE /contacts/:id.

Операції створені за допомогою createAsyncThunk. contactsSlice обробляє завантаження й помилки. Пошук за іменем працює без урахування регістру. Повторні імена блокуються.

## Перевірка

```sh
npm run lint:js
npm test -- --watchAll=false --runInBand
npm run build
```
