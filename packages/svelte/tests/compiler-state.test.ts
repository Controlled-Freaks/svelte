import { assert, describe, it } from 'vitest';
import * as state from '../src/compiler/state.js';

describe('compiler state', () => {
	it('defaults component_name to <unknown> before any compilation', () => {
		assert.equal(state.component_name, '<unknown>');
	});
});
