import { test } from '../../test';
import { normalise_trace_logs } from '../../../helpers.js';

// `$inspect.trace` only records what the traced reaction itself reads, not what a derived it reads
// depends on, and reports when there are no dependencies at all
export default test({
	compileOptions: {
		dev: true
	},

	test({ assert, logs }) {
		assert.equal(
			logs.filter((log) => typeof log === 'string' && log.includes('no reactive dependencies'))
				.length,
			1
		);

		assert.deepEqual(normalise_trace_logs(logs), [
			{ log: 'empty' },
			{ log: 'derived' },
			{ log: '$derived', highlighted: true },
			{ log: 'double', highlighted: false },
			{ log: 0 },
			{ log: '$state', highlighted: true },
			{ log: 'count', highlighted: false },
			{ log: 0 }
		]);
	}
});
