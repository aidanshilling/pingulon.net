<script lang="ts">
	import NavTitle from "#lib/NavTitle.svelte";
	import { isMobile } from "#lib/store.ts";
</script>

{#if $isMobile}
	<NavTitle />
{/if}
<div>No photos yet.</div>
