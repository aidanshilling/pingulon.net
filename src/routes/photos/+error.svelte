<script lang="ts">
	import { page } from "$app/state";
	import NavTitle from "#lib/NavTitle.svelte";
	import { isMobile } from "#lib/store.ts";
</script>

{#if $isMobile}
	<NavTitle />
{/if}
<h1>{page.status}</h1>
<p>{page.error?.message}</p>

<style>
	h1 {
		margin: 0;
	}
</style>
