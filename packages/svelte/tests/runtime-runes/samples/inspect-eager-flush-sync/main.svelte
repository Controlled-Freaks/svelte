<script lang="ts">
	let count = $state(0);
	let list = $state<number[]>([]);
	let seen: string[] = [];
	let result = $state('');

	$inspect(count).with((type, v) => type === 'update' && seen.push(`count:${v}`));
	$inspect(list).with((type, v) => type === 'update' && seen.push(`list:${v.join()}`));

	function run() {
		count++;
		// $inspect must have run synchronously by now
		const after_set = seen.join();
		seen.length = 0;

		list.push(1, 2);
		// ...and array methods must defer it until the method has finished
		result = `${after_set} | ${seen.join()}`;
	}
</script>

<button onclick={run}>run</button>
<output>{result}</output>
