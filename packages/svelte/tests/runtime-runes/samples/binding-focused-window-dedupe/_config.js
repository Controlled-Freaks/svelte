import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	test({ assert, target }) {
		const [input] = target.querySelectorAll('input');
		const [output] = target.querySelectorAll('output');

		const initial = output.textContent;

		// initial value is reported exactly once
		assert.match(initial ?? '', /^(true|false),$/);

		// make sure we start from an unfocused state
		input.blur();
		window.dispatchEvent(new Event('blur'));
		flushSync();
		const unfocused = initial === 'false,' ? 'false,' : 'true,false,';
		assert.equal(output.textContent, unfocused);

		// events that don't change the value don't call the setter again
		window.dispatchEvent(new Event('blur'));
		flushSync();
		assert.equal(output.textContent, unfocused);

		input.focus();
		window.dispatchEvent(new Event('focus'));
		flushSync();
		assert.equal(output.textContent, unfocused + 'true,');

		window.dispatchEvent(new Event('focus'));
		flushSync();
		assert.equal(output.textContent, unfocused + 'true,');

		input.blur();
		window.dispatchEvent(new Event('blur'));
		flushSync();
		assert.equal(output.textContent, unfocused + 'true,false,');
	}
});
