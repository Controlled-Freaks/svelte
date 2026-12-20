<script lang="ts">
	let obj: any = $state({});
	let plain: any = $state({});
	let arr = $state([1, 2, 3]);

	// creates an uninitialized source for the inherited `toString`
	$effect(() => {
		obj.toString;
	});

	function run() {
		Object.preventExtensions(obj);
		obj.toString = 'x';
		plain.a = 1;
		arr.length = 1;
	}
</script>

<button onclick={run}></button>
<output>{typeof obj.toString} {plain.a} {arr.length}</output>
