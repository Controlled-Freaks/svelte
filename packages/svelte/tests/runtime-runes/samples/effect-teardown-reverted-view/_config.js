import { flushSync } from 'svelte';
import { test } from '../../test';

// A teardown sees the values, and the proxy keys, from before the writes that caused it —
// even if an effect writes the value a source already has in between — and can't create effects
export default test({
	test({ assert, target, logs }) {
		const [del, go] = target.querySelectorAll('button');

		flushSync(() => del.click());
		flushSync(() => go.click());

		assert.deepEqual(logs, ['keys=a', 'effect_in_teardown', 'effect keys=a,b', 'x=0']);
	}
});
