<script lang="ts">
	import Child from './Child.svelte';

	let { log } = $props();

	let condition = $state(true);
	const deferred = Promise.withResolvers<string>();
</script>

<button onclick={() => (condition = false)}>toggle</button>
<button onclick={() => deferred.resolve('hello')}>resolve</button>

<svelte:boundary>
	{#if condition}
		<Child promise={deferred.promise} {log} />
	{/if}

	{#snippet pending()}
		<p>pending</p>
	{/snippet}
</svelte:boundary>
