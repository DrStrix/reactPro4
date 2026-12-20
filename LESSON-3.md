# LESSON-3 — Advenced Redux и асинхронность
Ветка: lesson-3

## Запуск
npm ci && npm run dev
npm run build

## Чек-лист
- [x] API корректно описан и экспортирует хук useGetTasksQuery
- [x] Загрузка задач происходит без ошибок
- [x] Используется transformResponse для получения массива
- [x] Реализован хук useTasks, в котором данные загружаются через useGetTasksQuery
- [x] Задачи отображаются в интерфейсе
- [x] Код структурирован в соответствии с FSD
- [x] Использован useEffect для загрузки данных в useState
- [x] Реализована функция removeTask
- [x] После удаления задача исчезает из UI
- [x] baseApi создан и экспортирован из shared/api/baseApi.ts, tagTypes включает Tasks
- [x] taskApi использует injectEndpoints от baseApi, getTasks корректно возвращает Task[]
- [x] в store подключены baseApi.reducer и baseApi.middleware один раз
