import { expect, test } from 'bun:test';

import { toggleVariants } from '../packages/lib/dist/components/Toggle.js';

// Ark sets data-pressed and data-state="on" together on a standalone Toggle.
// A pressed colour on data-state too would beat a consumer's data-pressed colour.
test('lets a consumer data-pressed colour replace the pressed style', () => {
  const classes = toggleVariants({
    class: 'data-pressed:bg-blue-500/15 data-pressed:text-blue-400',
  }).split(' ');

  expect(classes).toContain('data-pressed:text-blue-400');
  expect(classes).not.toContain('data-pressed:text-accent-foreground');
  expect(classes.some((name) => name.startsWith('data-[state=on]:'))).toBe(false);
});
