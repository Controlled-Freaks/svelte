import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	compileOptions: {
		dev: true
	},

	test({ assert, target }) {
		const [button] = target.querySelectorAll('button');
		const [output] = target.querySelectorAll('output');

		flushSync(() => button.click());

		assert.htmlEqual(output.innerHTML, 'count:1 | list:1,2');
	}
});
