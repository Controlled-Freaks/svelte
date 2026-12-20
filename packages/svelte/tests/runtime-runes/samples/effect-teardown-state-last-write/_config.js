import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	test({ assert, target, logs }) {
		const [button] = target.querySelectorAll('button');

		flushSync(() => button.click());
		assert.deepEqual(logs, [['a']]);

		logs.length = 0;
		flushSync(() => button.click());

		// `a` was absent before the write that caused this teardown
		assert.deepEqual(logs, [[]]);
	}
});
