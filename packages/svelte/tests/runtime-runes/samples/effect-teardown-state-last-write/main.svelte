<script lang="ts">
	let count = $state(0);
	let object = $state<Record<string, number>>({ a: 0 });

	$effect(() => {
		count;

		return () => {
			console.log(Reflect.ownKeys(object));
		};
	});

	function update() {
		if (count === 0) {
			delete object.a;
			count += 1;
		} else {
			// the last write before the teardown runs
			count += 1;
			Object.defineProperty(object, 'a', {
				value: 1,
				writable: true,
				enumerable: true,
				configurable: true
			});
		}
	}
</script>

<button onclick={update}>update</button>
