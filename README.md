# lanbook-downloader

Добавляет кнопку скачивания PDF в читалку reader.lanbook.com.

## Установка

Скачай нужный архив со [страницы релизов](../../releases) и распакуй его.

<details>
<summary>Chrome</summary>

1. Открой `chrome://extensions`
2. Включи «Режим разработчика» (переключатель в правом верхнем углу)
3. Нажми «Загрузить распакованное расширение» и выбери папку
</details>

<details>
<summary>Brave</summary>

1. Открой `brave://extensions`
2. Включи «Режим разработчика» (переключатель в правом верхнем углу)
3. Нажми «Загрузить распакованное расширение» и выбери папку
</details>

<details>
<summary>Edge</summary>

1. Открой `edge://extensions`
2. Включи «Режим разработчика» (переключатель в левой панели внизу)
3. Нажми «Загрузить распакованное» и выбери папку
</details>

<details>
<summary>Opera</summary>

1. Открой `opera://extensions`
2. Включи «Режим разработчика» (переключатель в правом верхнем углу)
3. Нажми «Загрузить распакованное расширение» и выбери папку
</details>

<details>
<summary>Firefox</summary>

1. Открой `about:debugging#/runtime/this-firefox`
2. Нажми «Загрузить временное дополнение»
3. Выбери любой файл внутри распакованной папки
</details>

---

## Сборка

```bash
bun install

bun run build # Chrome
bun run zip # + архив
# or
bun run build:firefox # Firefox
bun run zip:firefox # + архив
```

Собранное расширение появится в `.output/`.
