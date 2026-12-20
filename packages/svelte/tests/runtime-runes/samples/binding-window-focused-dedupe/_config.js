import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	test({ assert, target, window }) {
		const [output] = target.querySelectorAll('output');

		// initial value is reported once
		assert.equal(output.textContent, '1');

		// unchanged focus state must not call the setter again
		window.dispatchEvent(new window.Event('focus'));
		window.dispatchEvent(new window.Event('blur'));
		flushSync();
		assert.equal(output.textContent, '1');
	}
});
