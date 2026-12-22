# Grid Studio · Сетка для трёх экранов

Design responsive Tailwind grids with live breakpoint previews and standalone HTML export.

![Сетка для трёх экранов](preview.png)

## Run offline

[Download ZIP](https://github.com/mirikk007/tailwind-grid-studio/archive/refs/heads/main.zip), extract all files and open **index.html** in a modern browser. The interface is in Russian and the included example is synthetic. No installation or API key is required.

## Как использовать

Введите заголовок каждой плитки с новой строки. Выберите число колонок для каждой ширины, проверьте результат ползунком и скачайте страницу.

До 30 плиток и 6 колонок. В комплекте только нужные классы Tailwind. Пороги md и lg равны 48rem и 64rem.

## Developer notes

~~~js
GridKit.page({labels:['Alpha','Beta'],cols:[1,2,3],gap:4})
~~~

The reusable API is **`GridKit.page(options)`** in [extension.js](extension.js). Load the [vendor files](vendor/SOURCE.md) in the same order as [index.html](index.html), then load the extension. [app.js](app.js) contains a working example.

Open **index.html?test** to run [the checks](tests.js) in your browser. The page shows PASS and the assertion count or FAIL and the first mismatch.

## Attribution

Independent extension built on [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) 4.3.5. The first commit includes a local browser distribution with [provenance](vendor/SOURCE.md) and its [original license](vendor/LICENSE). The original additions are [MIT licensed](LICENSE).
