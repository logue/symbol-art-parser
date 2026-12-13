import { afterEach } from 'rstack/test';

// Shared DOM cleanup between tests (see `define.test` in rstack.config.ts).
afterEach(() => {
  document.body.replaceChildren();
});
