<script lang="ts">
	let count = $state(0);
	let double = $derived(count * 2);

	$effect(() => {
		$inspect.trace('empty');
	});

	$effect(() => {
		$inspect.trace('derived');
		double;
	});
</script>

<button onclick={() => count++}>{count}</button>
