# Чек-лист 1 декабря: пункты 8–11

База: `ea8211b880e0e6a3dad7cc843dd774aa32573c95` (origin/main). Ветка: `fix/december-checklist-8-11`. Прод, серверный preview и main не менялись.

## 8. Кликабельность и результаты

- Роадмап, все 20 карточек проектов: ссылка покрывает карточку целиком, включая заголовок, описание и отступы. Сохранены нативные открытие в новой вкладке, контекстное меню и клавиатурная активация; доступное имя содержит проект и неделю. Вся карточка получает видимый фокус.
- Модальное окно темы, ячейки «Тест»/«Практика»: отступы теперь принадлежат ссылке соответствующего шага. Раньше клик рядом с точкой попадал в обработчик строки и открывал теорию. Минимальная высота области — 44px.
- Практика, вывод автопроверки: явно названы состояния «ещё не проверено», «проверяем», «пройдено», «не пройдено», добавлено объявление для screen reader. Убрано ошибочное сообщение об успехе при отрицательном результате без stdout/stderr. На время новой проверки прежний PASS и прежний лог скрываются. Технический вывод сохранён; при отсутствии подробностей предложены повторная проверка и обращение к куратору.
- Широкий экран с `hover: none`: разделитель больше не удаляется из сетки, редактор и вывод занимают свои колонки вместо полосы 8px. На десктопе разделители поддерживают стрелки с шагом 16px; проверено unit-тестами.
- Квиз: вместо OK/FAIL показан понятный итог с указанием, где смотреть ошибки; фокус варианта ответа виден на всей строке.
- Проверка навигационных кнопок, вкладок редактора и мобильных вкладок: используются нативные button/Link; дополнительного перехвата кликов и вставки нет.

Браузер Chromium 156 на Linux: 1440 и 390px. Проверены углы и середина всех 20 карточек, клик мышью по краю ячейки квиза на десктопе, переход по названию урока на мобилке (колонки теста/практики там скрыты существующим layout), ошибочное и успешное решения, повторный запуск с Enter и автоматическое открытие вывода. Переполнение — 0. На широком экране дополнительно проверены ненулевые размеры редактора и вывода при `hover: none`. Квиз пройден с ошибками и без ошибок на обеих ширинах, ответы выбирались Space; итог и переносы проверены (`item8-quiz.json`). Сырые результаты — `item8-browser.json`, скриншоты — `screenshots/item8-*`.

Регрессионный тест отрицательного результата без логов сначала упал на исходной реализации, затем прошёл после исправления.

## 9. Вставка в Monaco

Редактор использовал включённый по умолчанию экспериментальный EditContext (Monaco 0.55.1). Перехвата Cmd+V в коде приложения нет; общие хоткеи перехватывают только Ctrl/Cmd+Enter. Отключён EditContext: используется штатный textarea-путь Monaco, без собственного чтения буфера и перехвата клавиш. Известные upstream-проблемы: https://github.com/microsoft/monaco-editor/issues/5081 и https://github.com/microsoft/vscode-documentdb/issues/469 .

Проверено в настоящем Headless Chromium 156.0.8078.47 на Linux x86_64, локальный тренажёр с basename `/app/`, внутри урока Hello, World!, редактируемый `solution.js`: Ctrl+V из системного буфера, три строки с кириллицей, замена выделения, undo. Значение проверено в модели Monaco, текст вставился ровно один раз. Разрешение буфера дано только тестовому localhost через CDP.

Реальной macOS и Windows нет. Cmd+V на macOS Chrome/Safari и Ctrl+V на Windows **остаются ручными проверками**. Причина конкретного сбоя на Mac не воспроизведена; отключение экспериментального ввода — исправление совместимости, требующее подтверждения на устройстве пользователя. Linux сам по себе не подтверждает устранение Mac-дефекта. В этой среде Ctrl+V проходит также с EditContext, поэтому нет доказанного сценария «падает до / проходит после» для macOS.

Ручной сценарий: открыть `/app/learn/02-modul-2/01-osnovy-javascript/2/exercise`, выбрать редактируемый solution.js, вставить Cmd+V несколько строк из внешнего редактора; проверить переносы и кириллицу, выделить часть и заменить вставкой, отменить Cmd+Z. Повторить в Chrome и Safari на реальной macOS; на Windows — Ctrl+V.

## 10. К обучению

Подписанная вторичная кнопка-ссылка `← К обучению` присутствует в общей шапке теории, квиза и практики. Всегда ведёт к обзору роадмапа; origin с узлом темы больше не уводит внутрь темы. Без origin путь — `/roadmaps/frontend-bootcamp`. Сохранён origin курса, если он задан. Минимальная высота 44px, видимая рамка фокуса.

Прямой вход во все три шага Hello, World! проверен на 1440×1000 и 390×1000: ссылка видима, горизонтальное переполнение 0, фокус и Enter приводят к обзору с 20 проектами. Это локальная браузерная проверка `/app/`, не опубликованный preview. На узком экране отдельно проверен Shift+Tab от кнопки меню к ссылке «К обучению». Автотесты дополнительно проверяют три прямых маршрута и origin с fromNode.

## 11. Проекты

Проверены все 20 карточек (19 уникальных адресов). Старые ссылки отвечают 200, но ведут к **другому содержимому** — объявлению о закрытии Classroom: https://github.com/orgs/community/discussions/205975 . По объявлению сервис закрыт 28 августа 2026 года.

Подтверждённый новый механизм в той же организации: `it-ptitsa-mentor/assignment-signup`, SHA `ba3c2f385332b797b910e1569e61777018892301`:

- `scripts/assignments.txt`: все 19 имён совпадают с карточками.
- `.github/ISSUE_TEMPLATE/assignment.yml`: те же варианты выбора.
- `.github/workflows/create-assignment-repo.yml`: принимает имя из title, проверяет по assignments.txt, создаёт репозиторий из одноимённого шаблона, приглашает ученика.

Все новые ссылки прошли GET: 200 на странице входа GitHub с сохранённым полным return_to. Это ожидаемый вход для неавторизованного пользователя, не доказательство успешного создания задания. На локальном роадмапе проверены все 20 href: title и assignment совпадают с названием карточки. React-Todo W8/W10 намеренно используют один репозиторий; это прямо записано в описании обеих карточек.

**Осталось проверить с доступом ученика/владельца — для каждого проекта ниже:** открытие формы после входа, предвыбранное задание, наличие приватного одноимённого template-репозитория и успешную выдачу копии. Issues и репозитории во время аудита не создавались. Подтверждение маршрутизации по workflow не заменяет проверку разрешений и секретов workflow.

Ссылки заменены в SSOT и публичной копии. Экспортёр также мигрирует старые Classroom URL, чтобы следующий экспорт не откатил исправление. Старое имя поля `classroomUrl` сохранено для совместимости формата.

### Все замены

- W1 **TextMaster-CLI**: https://classroom.github.com/a/6zMHNA7Z → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=TextMaster-CLI&assignment=TextMaster-CLI
- W2 **Recipe-Builder**: https://classroom.github.com/a/8I5Dxv44 → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=Recipe-Builder&assignment=Recipe-Builder
- W3 **Product-Catalog**: https://classroom.github.com/a/zdWF3kFk → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=Product-Catalog&assignment=Product-Catalog
- W4 **Data-Processor-Data-Pipeline**: https://classroom.github.com/a/lzOc3xLK → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=Data-Processor-Data-Pipeline&assignment=Data-Processor-Data-Pipeline
- W5 **GitHub-Repo-Viewer**: https://classroom.github.com/a/SB1iRdLJ → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=GitHub-Repo-Viewer&assignment=GitHub-Repo-Viewer
- W6 **mini-YouTube-Comments**: https://classroom.github.com/a/aKropKl9 → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=mini-YouTube-Comments&assignment=mini-YouTube-Comments
- W7 **React-Counter**: https://classroom.github.com/a/dwVgaTsK → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Counter&assignment=React-Counter
- W7 **React-Accordion**: https://classroom.github.com/a/y84aAS5T → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Accordion&assignment=React-Accordion
- W8 **React-Tabs**: https://classroom.github.com/a/aZP91FGP → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Tabs&assignment=React-Tabs
- W8 **React-User-Cards**: https://classroom.github.com/a/D66ROlHE → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-User-Cards&assignment=React-User-Cards
- W8 **React-Todo**: https://classroom.github.com/a/SjdA3T1I → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Todo&assignment=React-Todo
- W9 **React-Timer**: https://classroom.github.com/a/DA8tFNow → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Timer&assignment=React-Timer
- W9 **React-Form-Validation**: https://classroom.github.com/a/IHIaqo-_ → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Form-Validation&assignment=React-Form-Validation
- W10 **React-Todo**: https://classroom.github.com/a/SjdA3T1I → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Todo&assignment=React-Todo
- W11 **React-Router-App**: https://classroom.github.com/a/s8qFfzRx → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Router-App&assignment=React-Router-App
- W12 **React-Movie-App**: https://classroom.github.com/a/0RbcOkV0 → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=React-Movie-App&assignment=React-Movie-App
- W13 **RHF-Forms**: https://classroom.github.com/a/eCYRCYfs → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=RHF-Forms&assignment=RHF-Forms
- W14 **TS-Playground**: https://classroom.github.com/a/vYCB-Mst → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=TS-Playground&assignment=TS-Playground
- W15 **RTK-App**: https://classroom.github.com/a/m9Zs7Sm2 → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=RTK-App&assignment=RTK-App
- W16 **Rick-And-Morty-React**: https://classroom.github.com/a/NbVjVv0q → https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?template=assignment.yml&title=Rick-And-Morty-React&assignment=Rick-And-Morty-React

## Проверки и передача

- Unit: итоговый полный прогон 214/214, включая миграцию адресов, с одним воркером. Параллельный прогон имел таймауты раннера.
- Feature: 28/28, один воркер. При одновременной браузерной проверке повторный прогон имел таймауты раннера; проверка повторена отдельно.
- `pnpm -r typecheck`: успешно. Сборка `VITE_STATIC_API=true VITE_BASE_PATH=/app/ pnpm --filter @ptitsa/web build`: успешно, штатное предупреждение о размере static-api bundle.
- Сырые результаты браузера: `after-browser.json`; все цепочки старых и новых URL: `project-links.json`.
- Скриншоты до/после: `screenshots/`, десктоп 1440 и узкий экран 390.
- GitHub read доступен, push без авторизации отклонён (`could not read Username`, prompts disabled). Поэтому передаётся `git format-patch --binary` от указанной базы. Мердж и деплой требуют согласования пользователя и не выполнялись.
