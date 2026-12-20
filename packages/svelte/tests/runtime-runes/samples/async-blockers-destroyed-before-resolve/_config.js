import { tick } from 'svelte';
import { test } from '../../test';

/** @type {string[]} */
const calls = [];

export default test({
	props: {
		/** @param {string} value */
		log(value) {
			calls.push(value);
			return value;
		}
	},

	async test({ assert, target }) {
		const [toggle, resolve] = target.querySelectorAll('button');

		// destroy the component while its script is still waiting on the promise
		toggle.click();
		await tick();

		resolve.click();
		await tick();
		await tick();

		assert.deepEqual(calls, []);
		assert.htmlEqual(
			target.innerHTML,
			`
				<button>toggle</button>
				<button>resolve</button>
			`
		);
	}
});
