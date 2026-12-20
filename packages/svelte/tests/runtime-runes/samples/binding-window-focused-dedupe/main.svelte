<script lang="ts">
	let calls: boolean[] = $state([]);
</script>

<svelte:window bind:focused={() => false, (v) => calls.push(v)} />

<output>{calls.length}</output>
