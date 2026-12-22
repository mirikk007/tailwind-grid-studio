'use strict';
const GridKit = (() => {
  function classes({ cols, gap }) {
    if (
      !Array.isArray(cols) ||
      cols.length !== 3 ||
      !cols.every((n) => Number.isInteger(n) && n >= 1 && n <= 6) ||
      ![2, 4, 6, 8].includes(gap)
    )
      throw Error('Проверьте колонки и отступы');
    return (
      'grid grid-cols-' +
      cols[0] +
      ' md:grid-cols-' +
      cols[1] +
      ' lg:grid-cols-' +
      cols[2] +
      ' gap-' +
      gap
    );
  }
  const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  function page(options) {
    const { labels } = options;
    if (!Array.isArray(labels) || !labels.length || labels.length > 30)
      throw Error('Укажите от 1 до 30 подписей');
    const tiles = labels
      .map(
        (label, i) =>
          '<article class="min-h-24 rounded-xl p-4 font-bold break-all ' +
          (i % 3 === 0 ? 'bg-sky-800 text-white' : 'bg-sky-100 text-sky-900') +
          '"><small>' +
          String(i + 1).padStart(2, '0') +
          '</small><br>' +
          escape(label) +
          '</article>',
      )
      .join('\n');
    return (
      '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Сетка</title><style>body{margin:0;font:20px/1.5 system-ui}*{box-sizing:border-box}small{opacity:.72;font-size:14px}' +
      '/*\nMIT License\n\nCopyright (c) Tailwind Labs, Inc.\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n\n*/\n' +
      GRID_CSS +
      '</style><main class="p-4 ' +
      classes(options) +
      '">\n' +
      tiles +
      '\n</main></html>'
    );
  }
  return { classes, page };
})();
