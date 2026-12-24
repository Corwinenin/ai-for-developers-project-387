# Tasks

## 1. Навигация в шапке

- [ ] 1.1 Добавить пункт «Инструкция» в навигацию шапки (`frontend/src/components/layout.tsx`) и проверить, что пункт отображается рядом с «Записаться» и «Предстоящие события»

## 2. Страница инструкции

- [ ] 2.1 Создать страницу `/instruction` (`frontend/src/pages/instruction.tsx`) с разделами «Для кого», «Какой вопрос решает», «Пошаговая инструкция пользования» и верифицировать, что страница рендерит все три раздела

## 3. Маршрутизация

- [ ] 3.1 Зарегистрировать роут `/instruction` в `frontend/src/App.tsx` внутри `Layout` и проверить, что страница доступна по пути `/instruction`

## 4. Проверки

- [ ] 4.1 Запустить `mise run check` и убедиться, что все проверки зелёные (frontend:lint, frontend:test, frontend:build)

## Workflow follow-up

- Создать PR в `main` с описанием по шаблону Summary / Evidence / Merge Danger / Closes #N
- После merge проверить, что Change заархивирован через `openspec archive`
