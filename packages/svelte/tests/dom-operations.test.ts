// @vitest-environment jsdom
import { assert, it } from 'vitest';
import { $window, init_operations } from '../src/internal/client/dom/operations.js';

it('exposes the global window', () => {
	assert.equal($window, window);
});

it('only initializes once', () => {
	init_operations();

	// `init_operations` resets this property on the prototype, so a second run would clear it
	(Element.prototype as any).__e = 'marker';
	init_operations();
	assert.equal((Element.prototype as any).__e, 'marker');
});
