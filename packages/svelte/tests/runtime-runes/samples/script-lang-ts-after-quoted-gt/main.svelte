<script data-foo="a > b" lang="ts">
	let count: number = $state(0);
</script>

<button onclick={() => count++}>clicks</button>
<output>{count}</output>
