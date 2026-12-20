// @vitest-environment node
import { assert, it } from 'vitest';

it('can be imported without a window and leaves $window undefined', async () => {
	assert.equal(typeof window, 'undefined');

	const operations = await import('../src/internal/client/dom/operations.js');
	assert.equal(operations.$window, undefined);
});
