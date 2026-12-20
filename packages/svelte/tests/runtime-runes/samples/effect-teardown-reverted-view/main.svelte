<script lang="ts">
	let go = $state(false);
	let x = $state(0);
	let obj: Record<string, number> = $state({ a: 1, b: 2 });

	$effect(() => {
		go;

		return () => {
			console.log(`keys=${Reflect.ownKeys(obj)}`);

			try {
				$effect(() => {});
			} catch (e: any) {
				console.log(e.message.split('\n')[0]);
			}
		};
	});

	$effect(() => {
		if (go) {
			x = 1;
			console.log(`effect keys=${Reflect.ownKeys(obj)}`);
		}
	});

	$effect(() => {
		go;

		return () => console.log(`x=${x}`);
	});
</script>

<button onclick={() => delete obj.b}>delete</button>

<button
	onclick={() => {
		go = true;
		x = 1;
		Object.defineProperty(obj, 'b', {
			value: 3,
			writable: true,
			enumerable: true,
			configurable: true
		});
	}}>go</button
>
