'use strict';
async function runChecks() {
  let passed = 0;
  function equal(a, b) {
    if (JSON.stringify(a) !== JSON.stringify(b))
      throw Error(JSON.stringify(a) + ' !== ' + JSON.stringify(b));
    passed++;
  }
  function fails(fn) {
    try {
      fn();
    } catch {
      passed++;
      return;
    }
    throw Error('Expected rejection');
  }
  const opts = { labels: ['<img>', 'A&B'], cols: [1, 2, 4], gap: 6 };
  equal(GridKit.classes(opts), 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6');
  equal(GridKit.page(opts).includes('&lt;img&gt;'), true);
  equal(GridKit.page(opts).includes('A&amp;B'), true);
  fails(() => GridKit.page({ ...opts, labels: [] }));
  fails(() => GridKit.page({ ...opts, labels: Array(31).fill('') }));
  fails(() => GridKit.classes({ ...opts, gap: 1 }));
  fails(() => GridKit.classes({ ...opts, cols: [1, 1, 7] }));

  warn('PASS ' + passed);
}
runChecks().catch((e) => warn('FAIL ' + e.message));
