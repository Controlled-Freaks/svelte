import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	test({ assert, target }) {
		const [button] = target.querySelectorAll('button');
		const [output] = target.querySelectorAll('output');

		assert.htmlEqual(output.innerHTML, '1 2 3 | 4 5 | 6 7 | 7 8 | 9 | d1 | x,y');

		flushSync(() => button.click());

		assert.htmlEqual(output.innerHTML, '2 2 3 | 4 5 | 6 7 | 7 8 | 9 | d1 | x,y');
	}
});
