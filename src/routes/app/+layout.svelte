<script lang="ts">
    let { children } = $props();
</script>

<svelte:head>
    <title>GSEDesktop</title>
</svelte:head>
<main>
    {@render children()}
</main>
