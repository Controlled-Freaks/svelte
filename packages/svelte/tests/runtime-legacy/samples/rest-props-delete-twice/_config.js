import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	html: `<button>delete a</button>\n{"a":1,"b":2}\n1`,

	test({ assert, target }) {
		const [btn] = target.querySelectorAll('button');

		btn.click();
		flushSync();
		assert.htmlEqual(target.innerHTML, `<button>delete a</button>\n{"b":2}\n2`);

		// deleting an already-deleted key must not invalidate $$restProps again
		btn.click();
		flushSync();
		assert.htmlEqual(target.innerHTML, `<button>delete a</button>\n{"b":2}\n2`);
	}
});
