import { describe, expect, it } from 'vitest';
import { parse } from 'svelte/compiler';

describe('lang attribute detection', () => {
	it('does not backtrack exponentially on long attribute lists', () => {
		const attrs = Array.from({ length: 5000 }, (_, i) => `a${i}=b`).join(' ');
		const start = performance.now();
		parse(`<script ${attrs}>let x = 1;</script>`);
		expect(performance.now() - start).toBeLessThan(2000);
	});
});
