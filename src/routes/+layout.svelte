<script lang="ts">
	import favicon from "#lib/assets/favicon.svg";
	import StoryCard from "#lib/StoryCard.svelte";
	import type { LayoutProps } from "./$types";
	import { page } from "$app/state";
	import bgUrl from "#lib/assets/bg.webp";
	import bgSmUrl from "#lib/assets/bg-small.webp";
	import penguin from "#lib/assets/favicon.svg";
	import { browser } from '$app/env';

	import { onMount, tick } from "svelte";
	import { onNavigate } from "$app/navigation";
	import NavTitle from "#lib/NavTitle.svelte";
	import type { PhotoCollectionSummary } from "#lib/photos.ts";
	import { sectionOf } from "#lib/sections.ts";
	import { isMobile } from "#lib/store.ts";
	import { stories } from "#lib/store.ts";

	const currentStory = $derived(
		page.url.pathname.split("/").filter(Boolean).pop(),
	);
	const photosBackground = "#f6f4ee";
	const section = $derived(sectionOf(page.url.pathname));
	const collections = $derived<PhotoCollectionSummary[]>(
		page.data.collections ?? [],
	);

	$effect(() => {
		const url = window.innerWidth < 768 ? bgSmUrl : bgUrl;
		const onPhotos = section === "photos";
		document.body.style.backgroundImage = onPhotos ? "none" : `url("${url}")`;
		document.body.style.backgroundColor = onPhotos ? photosBackground : "";
		document.body.style.setProperty(
			"--bg-color",
			onPhotos ? photosBackground : "",
		);
	});

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		if (!navigation.from || !navigation.to) return;
		const leaving = sectionOf(navigation.from.url.pathname);
		const entering = sectionOf(navigation.to.url.pathname);
		if (leaving === entering) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
				await tick();
			});
		});
	});

	if (browser) {
		onMount(() => {
			const update = () => {
				isMobile.set(window.innerWidth < 768); // your breakpoint
			};

			update();
			window.addEventListener("resize", update);

			return () => window.removeEventListener("resize", update);
		});
		const preloadBg = (url: string) => {
			const img = new window.Image();
			img.src = url;
		};
		preloadBg(bgUrl);
		preloadBg(bgSmUrl);

		document.body.classList.add("bg-loaded");
	}

	let { data, children }: LayoutProps = $props();
	stories.set(data.stories);
</script>

<svelte:head>
	<link rel="icon" href={favicon + `?v=2`} />
	<link rel="preload" as="image" href={bgUrl} />
	<link rel="preload" as="image" href={bgSmUrl} />
</svelte:head>

<div id="top-bar">
	<img src={penguin} alt="Pingulon logo." />
	<a href="/"><span id="p">p</span>ingulon.net</a>
</div>

<div id="layout">
	{#if !$isMobile}
		<div id="nav">
			<NavTitle />
			{#if section === "stories"}
				<div id="nav-container">
					{#each data.stories as story, idx}
						<StoryCard
							href="/stories/{story.id}"
							name={story.name}
							idx={idx}
							selected={story.id === currentStory}
						/>
					{/each}
				</div>
			{:else if collections.length > 0}
				<div id="nav-container" class="borderless">
					{#each collections as collection, idx}
						<StoryCard
							href="/photos/{collection.slug}"
							name={collection.name}
							idx={idx}
							selected={collection.slug === currentStory}
						/>
					{/each}
				</div>
			{/if}
		</div>
	{/if}

	<div id="content" class:borderless={section === "photos"}>
		{@render children()}
	</div>
</div>

<style>
	:root {
		--bg-color: rgba(180, 255, 250, 0.15);
		--shadow-color: black;
		--text-color: black;
		--blur-radius: 100px;
	}
	:global(html) {
		font-family: "Inter", sans-serif;
		height: 100vh;
		min-height: 100vh;
		width: 100vw;
		margin: 0;
		padding: 0;
	}
	:global(body) {
		margin: 0;
		padding: 0;
		width: 100vw;
		background-size: cover;
		background-position: center;
		background-repeat: repeat;
		background-color: rgba(0, 0, 0, 1);
		color: var(--text-color);
	}

	:global(body.bg-loaded) {
		opacity: 1;
		transition: opacity 0.2s ease-out;
	}

	:global(body:not(.bg-loaded)) {
		opacity: 0;
	}

	:global(::view-transition-old(root)),
	:global(::view-transition-new(root)) {
		animation-duration: 0.45s;
		animation-timing-function: ease-in-out;
	}

	div#layout {
		display: flex;
		flex-direction: row;
		height: 95vh;
	}

	div#top-bar {
		display: flex;
		flex-direction: row;
		margin-right: 8px;
		font-weight: bold;
		align-items: flex-start;
		height: 5vh;
		justify-content: left;
		align-items: center;
	}
	img {
		margin-top: 10px;
		max-width: 30pt;
	}

	#p {
		font-size: 24pt;
	}

	div#nav {
		margin: 5px;
		max-height: 90vh;
		max-width: 30vw;
	}

	a {
		all: unset;
		cursor: pointer;
	}

	div#nav-container {
		display: flex;
		flex-direction: column;
		border-radius: 10px;
		border: 2px solid var(--text-color);
		justify-content: start;
		height: fit-content;
		box-shadow: 1px 2px var(--shadow-color);
		overflow-y: auto;
		overflow-x: hidden;
		background-color: var(--bg-color);
		backdrop-filter: blur(var(--blur-radius));
		-webkit-backdrop-filter: blur(var(--blur-radius));
	}

	div#content {
		height: fit-content;
		max-height: 90vh;
		width: 100%;
		margin: 5px;
		margin-right: 10px;
		border-radius: 10px;
		padding: 10px;
		border: 2px solid var(--text-color);
		box-shadow: 1px 2px var(--shadow-color);
		overflow: auto;
		background-color: var(--bg-color);
		backdrop-filter: blur(var(--blur-radius));
		-webkit-backdrop-filter: blur(var(--blur-radius));
	}

	div#content.borderless,
	div#nav-container.borderless {
		border-color: transparent;
		box-shadow: none;
	}
	div#content.borderless {
		scrollbar-color: rgba(0, 0, 0, 0.35) transparent;
	}
</style>
