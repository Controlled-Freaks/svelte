import { flushSync } from 'svelte';
import { test } from '../../test';

let has_focus = true;
const original = Object.getOwnPropertyDescriptor(document, 'hasFocus');

export default test({
	before_test() {
		has_focus = true;
		document.hasFocus = () => has_focus;
	},

	after_test() {
		if (original) Object.defineProperty(document, 'hasFocus', original);
		else delete (/** @type {any} */ (document).hasFocus);
	},

	test({ assert, target }) {
		const [output] = target.querySelectorAll('output');

		// initial value is reported once
		assert.equal(output.textContent, 'true 1');

		// unchanged value is not reported again
		window.dispatchEvent(new Event('focus'));
		flushSync();
		assert.equal(output.textContent, 'true 1');

		// changed value is reported
		has_focus = false;
		window.dispatchEvent(new Event('blur'));
		flushSync();
		assert.equal(output.textContent, 'false 2');

		window.dispatchEvent(new Event('blur'));
		flushSync();
		assert.equal(output.textContent, 'false 2');
	}
});
