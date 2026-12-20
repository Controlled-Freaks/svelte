import { expect, test } from 'vitest';
import { legacy_rest_props } from '../../src/internal/client/reactivity/props.js';

test('legacy_rest_props only records a deleted key once', () => {
	const exclude: string[] = [];
	const rest = legacy_rest_props({ a: 1, b: 2 }, exclude);

	expect(delete rest.a).toBe(true);
	expect(delete rest.a).toBe(true);

	expect(exclude).toEqual(['a']);
	expect(Reflect.ownKeys(rest)).toEqual(['b']);
});
