<script lang="ts">
	import StoryCard from "#lib/StoryCard.svelte";

	import { isMobile } from "#lib/store.ts";
	import { stories } from "#lib/store.ts";
</script>

{#if $isMobile}
	<div id="welcome">Welcome, pick a story from the list!</div>
	<div id="nav-title">
		<div>Stories</div>
		<div>({$stories.length})</div>
	</div>
	<div id="story-list">
		{#each $stories as story, idx}
			<StoryCard
				href="/stories/{story.id}"
				name={story.name}
				{idx}
				selected={false}
			></StoryCard>
		{/each}
	</div>
{:else}
	<div>Welcome, pick a story from the list!</div>
{/if}

<style>
	div#nav-title {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		border-radius: 10px;
		border: 2px solid var(--text-color);
		margin-bottom: 5px;
		padding: 8px;
		font-weight: bold;
		box-shadow: 1px 2px var(--shadow-color);
		background-color: var(--bg-color);
		backdrop-filter: blur(var(--blur-radius));
		-webkit-backdrop-filter: blur(var(--blur-radius));
	}

	div#story-list {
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
	div#welcome {
		margin-bottom: 10px;
	}
</style>
