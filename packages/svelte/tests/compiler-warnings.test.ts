import { expect, test } from 'vitest';
import { compileModule } from 'svelte/compiler';
import * as state from '../src/compiler/state.js';

// must run first: nothing has been compiled yet, so the shared array must be empty
test('state.warnings starts empty', () => {
	expect(state.warnings).toEqual([]);
});

const source = `
	let count = $state(0);
	export const double = count * 2;
`;

for (const generate of ['client', 'server', false] as const) {
	test(`compileModule returns warnings (generate: ${generate})`, () => {
		const result = compileModule(source, { generate });
		expect(result.warnings.map((w) => w.code)).toEqual(['state_referenced_locally']);

		// results must not share state with later compilations
		compileModule('export const a = 1;', { generate });
		expect(result.warnings.map((w) => w.code)).toEqual(['state_referenced_locally']);
	});
}
