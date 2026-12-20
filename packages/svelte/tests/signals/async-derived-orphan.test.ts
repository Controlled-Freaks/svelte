import { assert, it } from 'vitest';
import { async_derived } from '../../src/internal/client/reactivity/deriveds';

it('throws when async_derived is called outside of an async run', () => {
	assert.throws(() => async_derived(async () => 1), /async_derived_orphan/);
});
