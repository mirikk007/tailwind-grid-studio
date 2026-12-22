'use strict';
const frame = document.querySelector('iframe'),
  view = byId('view');
const inputs = ['Телефон', 'Планшет · md', 'Компьютер · lg', 'Отступ'].map((title, i) => {
  const label = el('label', title),
    select = el('select');
  for (const value of i === 3 ? [2, 4, 6, 8] : [1, 2, 3, 4, 5, 6])
    select.add(new Option(i === 3 ? value / 4 + ' rem' : value, value));
  select.value = [1, 2, 3, 4][i];
  label.append(select);
  byId('settings').append(label);
  return select;
});
function fit() {
  const w = +byId('width').value,
    scale = Math.min(view.clientWidth / w, 1);
  frame.style.width = w + 'px';
  frame.style.height = view.clientHeight / scale + 'px';
  frame.style.transform = 'scale(' + scale + ')';
  byId('current').textContent = w + ' px · ' + (w < 768 ? 'base' : w < 1024 ? 'md' : 'lg');
}
function update() {
  const options = {
    labels: byId('labels')
      .value.split('\n')
      .map((x) => x.trim())
      .filter(Boolean),
    cols: inputs.slice(0, 3).map((x) => +x.value),
    gap: +inputs[3].value,
  };
  try {
    frame.srcdoc = GridKit.page(options);
    byId('classes').textContent = GridKit.classes(options);
    warn('');
    byId('save').disabled = false;
  } catch (e) {
    frame.srcdoc = '';
    byId('classes').textContent = '';
    warn(e.message);
    byId('save').disabled = true;
  }
}
byId('save').onclick = () => download(new Blob([frame.srcdoc], { type: 'text/html' }), 'grid.html');
byId('settings').onchange = byId('labels').oninput = update;
byId('width').oninput = fit;
new ResizeObserver(fit).observe(view);
fit();
update();
