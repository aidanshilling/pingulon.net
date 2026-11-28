<script lang="ts">
	import { page } from "$app/state";
	import { sectionOf } from "#lib/sections.ts";
	import { stories } from "#lib/store.ts";

	let open = $state(false);
	let root = $state<HTMLDivElement>();

	const sections = $derived([
		{ id: "stories", label: "Stories", href: "/", count: $stories.length },
		{
			id: "photos",
			label: "Photos",
			href: "/photos",
			count: page.data.collections?.length ?? 0,
		},
	]);
	const currentId = $derived(sectionOf(page.url.pathname));
	const current = $derived(
		sections.find((section) => section.id === currentId) ?? sections[0],
	);

	function closeOnOutsideClick(e: MouseEvent) {
		if (open && root && !root.contains(e.target as Node)) open = false;
	}

	function closeOnEscape(e: KeyboardEvent) {
		if (e.key === "Escape") open = false;
	}
</script>

<svelte:window onclick={closeOnOutsideClick} onkeydown={closeOnEscape} />

<div class="nav-title" bind:this={root}>
	<button aria-expanded={open} onclick={() => (open = !open)}>
		<span>{current.label}</span>
		<span>({current.count})</span>
	</button>
	{#if open}
		{#each sections as section}
			<a
				href={section.href}
				class:selected={section.id === currentId}
				onclick={() => (open = false)}
			>
				{section.id === currentId ? `>` : ``}
				{section.label}
			</a>
		{/each}
	{/if}
</div>

<style>
	.nav-title {
		display: flex;
		flex-direction: column;
		min-width: 320px;
		border-radius: 10px;
		border: 2px solid var(--text-color);
		margin-bottom: 5px;
		box-shadow: 1px 2px var(--shadow-color);
		background-color: var(--bg-color);
		backdrop-filter: blur(var(--blur-radius));
		-webkit-backdrop-filter: blur(var(--blur-radius));
	}
	button {
		all: unset;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding: 8px;
		font-weight: bold;
		cursor: pointer;
	}
	button:focus-visible,
	a:focus-visible {
		outline: 2px solid var(--text-color);
		outline-offset: -4px;
	}
	a {
		all: unset;
		padding: 8px;
		border-top: 1px solid;
		cursor: pointer;
	}
	a:hover {
		text-decoration: underline;
		font-weight: bold;
	}
	.selected {
		font-weight: bold;
	}
</style>
