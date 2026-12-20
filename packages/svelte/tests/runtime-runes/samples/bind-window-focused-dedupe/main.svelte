<script lang="ts">
	let focused = $state(false);
	let calls = $state(0);
</script>

<svelte:window
	bind:focused={() => focused,
	(value) => {
		calls++;
		focused = value;
	}}
/>

<output>{focused} {calls}</output>
