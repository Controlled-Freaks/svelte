<script lang="ts">
	let focused = $state(false);
	let log = $state('');
</script>

<svelte:window
	bind:focused={
		() => focused,
		(v) => {
			log += v + ',';
			focused = v;
		}
	}
/>

<input />
<output>{log}</output>
