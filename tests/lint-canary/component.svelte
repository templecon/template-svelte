<!-- expect eslint: @typescript-eslint/no-floating-promises, svelte/no-at-html-tags, svelte/require-each-key, better-tailwindcss/no-conflicting-classes, better-tailwindcss/no-unknown-classes -->
<script lang="ts">
    let { html }: { html: string } = $props();
    let items = [1, 2, 3];
    Promise.resolve();
</script>

<p class="not-a-tailwind-class p-2 p-4">{@html html}</p>
{#each items as item}
    <b>{item}</b>
{/each}
