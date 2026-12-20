<script lang="ts">
	let { promise, log } = $props();

	let value = await promise;
</script>

<p>{log(value)}</p>
