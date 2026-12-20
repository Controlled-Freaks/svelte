import { test } from '../../test';

export default test({
	test({ assert, target }) {
		const [output] = target.querySelectorAll('output');
		assert.htmlEqual(output.innerHTML, '1');
	}
});
