<script lang="ts">
	let { a, ...rest } = $state({ a: 1, b: 2, c: 3 });
	let [first, ...tail] = $state([4, 5]);
	let {
		nested: [n, ...[m]]
	} = $state({ nested: [6, 7, 8] });
	let { ['computed']: computed, 'str-key': str, ...others } = $state({
		computed: 7,
		'str-key': 8,
		z: 9
	});
	let { missing = 'd1' } = $state({}) as { missing?: string };
	let [x, y] = $state(['x', 'y']);

	function bump() {
		a += 1;
	}
</script>

<button onclick={bump}>click</button>

<output>
	{a} {rest.b} {rest.c} | {first} {tail[0]} | {n} {m} | {computed} {str} | {others.z} | {missing} | {x},{y}
</output>
