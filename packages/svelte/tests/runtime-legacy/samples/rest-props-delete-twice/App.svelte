<script>
	let renders = 0;

	function track() {
		return ++renders;
	}

	function prune() {
		delete $$restProps.a;
	}
</script>

<button on:click={prune}>delete a</button>

{JSON.stringify($$restProps)}
{(JSON.stringify($$restProps), track())}
