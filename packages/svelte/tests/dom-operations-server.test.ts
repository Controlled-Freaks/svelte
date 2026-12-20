// @vitest-environment node
import { expect, test } from 'vitest';

test('importing client dom operations without a DOM does not throw and leaves $document undefined', async () => {
	expect(typeof document).toBe('undefined');

	const { $document } = await import('../src/internal/client/dom/operations.js');

	expect($document).toBeUndefined();
});
