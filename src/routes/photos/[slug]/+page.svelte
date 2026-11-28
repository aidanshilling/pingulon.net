<script lang="ts">
	import NavTitle from "#lib/NavTitle.svelte";
	import type { Photo } from "#lib/photos.ts";
	import StoryCard from "#lib/StoryCard.svelte";
	import { isMobile } from "#lib/store.ts";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();

	let dialog = $state<HTMLDialogElement>();
	let viewing = $state<Photo | null>(null);

	function view(photo: Photo) {
		viewing = photo;
		dialog?.showModal();
	}

	function closeOnBackdrop(e: MouseEvent) {
		if (e.target === dialog) dialog?.close();
	}
</script>

{#if $isMobile}
	<NavTitle />
	<div id="collection-list">
		{#each data.collections as collection, idx}
			<StoryCard
				href="/photos/{collection.slug}"
				name={collection.name}
				{idx}
				selected={collection.slug === data.collection.slug}
			/>
		{/each}
	</div>
{/if}

<div id="grid">
	{#each data.collection.photos as photo (photo.id)}
		<button aria-label="View {photo.name}" onclick={() => view(photo)}>
			<img
				src={photo.thumb.url}
				srcset="{photo.thumb.url} {photo.thumb.width}w, {photo.web.url} {photo.web.width}w"
				sizes="(max-width: 767px) 100vw, calc(50vw - 200px)"
				width={photo.thumb.width}
				height={photo.thumb.height}
				alt={photo.name}
				loading="lazy"
			/>
		</button>
	{/each}
</div>

<dialog bind:this={dialog} onclick={closeOnBackdrop} onclose={() => (viewing = null)}>
	{#if viewing}
		<img
			src={viewing.web.url}
			width={viewing.web.width}
			height={viewing.web.height}
			alt={viewing.name}
		/>
		<form method="dialog">
			<button aria-label="Close">×</button>
		</form>
	{/if}
</dialog>

<style>
	div#collection-list {
		display: flex;
		flex-direction: column;
		margin-bottom: 40px;
	}
	div#grid {
		columns: 2 260px;
		column-gap: 40px;
	}
	div#grid button {
		all: unset;
		display: block;
		width: 100%;
		break-inside: avoid;
		margin-bottom: 40px;
		cursor: zoom-in;
	}
	div#grid button:focus-visible {
		outline: 2px solid var(--text-color);
		outline-offset: 2px;
	}
	div#grid img {
		display: block;
		width: 100%;
		height: auto;
	}
	dialog {
		padding: 0;
		border: none;
		background: none;
		max-width: 96vw;
		max-height: 96vh;
		overflow: visible;
	}
	dialog::backdrop {
		background-color: rgba(0, 0, 0, 0.85);
	}
	dialog img {
		display: block;
		max-width: 96vw;
		max-height: 96vh;
		width: auto;
		height: auto;
	}
	dialog button {
		all: unset;
		position: fixed;
		top: 8px;
		right: 16px;
		font-size: 28pt;
		color: white;
		cursor: pointer;
	}
	dialog button:focus-visible {
		outline: 2px solid white;
	}
</style>
