# Mecenate Feed

Тестовое мобильное приложение на `React Native + Expo` с экраном ленты публикаций (`Feed`), реализованным по макету из Figma и требованиям из задания.

## Ссылки на задание

- Google Doc / PDF с описанием задания: [Mec _ Test assignment _ 1](https://drive.google.com/file/d/1Z3oi5idcUNQ8Mu_td37w0GQAw_NhZ_bM/view)
- Макет в Figma: [Test-Assignment--Copy-](https://www.figma.com/design/wnmjLmBYtwx0Rtvywa7Pru/Test-Assignment--Copy-?node-id=1-3265&p=f&t=UQtYd66W4Wbj3lXG-0)

## Стек

- `TypeScript`
- `React Native`
- `Expo` + `expo-router`
- `@tanstack/react-query` для работы с серверными данными
- `MobX` для состояния сессии и UI-флагов
- `zod` для runtime-валидации API-ответов

## Что сделано по заданию

- реализован экран ленты с рендерингом карточек постов через `FlatList`;
- подключена загрузка данных из `GET /posts` с cursor-based pagination;
- добавлен `pull-to-refresh` и подгрузка следующей страницы по скроллу;
- реализованы состояния экрана: `loading`, `error`, `empty`, `content`;
- добавлена обработка `paid`-контента: блюр обложки и заглушка вместо полного контента;
- реализовано раскрытие текста поста по кнопке "Показать еще";
- добавлено переключение лайка (`like/unlike`) с обновлением UI;
- структура кода разделена по слоям (`shared`, `entities`, `features`, `screens`, `stores`);
- оставлен опциональный моковый режим для отладки отдельных UI-сценариев и тестирования edge-case состояний.

## Запуск проекта

1. Установить зависимости:

```bash
npm install
```

2. Создать локальный `.env`:

```bash
cp .env.example .env
```

3. Запустить проект:

```bash
npm run start
```

4. Открыть приложение:
- `a` - Android emulator
- `i` - iOS simulator (на macOS)
- `w` - Web
- или отсканировать QR-код в Expo Go

## ENV переменные

Пример находится в `.env.example`.

- `EXPO_PUBLIC_API_BASE_URL` - базовый URL API (например, `https://k8s.mectest.ru/test-app`).
- `EXPO_PUBLIC_AUTH_TOKEN` - токен авторизации для запросов.
- `EXPO_PUBLIC_USE_MOCK_API` - `true/false`, использовать моковый источник данных.
- `EXPO_PUBLIC_SIMULATE_FEED_ERROR` - `true/false`, принудительно симулировать ошибку загрузки.
- `EXPO_PUBLIC_FEED_PAGE_SIZE` - размер страницы для пагинации.

Текущая рабочая конфигурация проекта - с реальным API (`EXPO_PUBLIC_USE_MOCK_API=false`).
Моковый режим (`EXPO_PUBLIC_USE_MOCK_API=true`) оставлен как опция только для локальной отладки UI и edge-case сценариев.

## Архитектура

```text
src/
  shared/
  entities/
  features/
  screens/
  stores/
```

- `React Query` отвечает за загрузку страниц ленты, курсоры и сетевые статусы.
- `MobX` хранит `authToken` и UI-настройки экрана.
- `entities/post/model/post.mapper.ts` преобразует DTO в UI-модель и вычисляет `isLocked`.
- `shared/theme` содержит дизайн-токены (цвета, отступы, типографика, радиусы).

## Полезные команды

```bash
npm run lint
npm run test
npm run test:watch
```
