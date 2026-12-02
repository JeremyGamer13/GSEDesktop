<script lang="ts">
    let { children } = $props();
</script>

<svelte:head>
    <title>GSEDesktop - Overlay</title>
</svelte:head>
<main>
    {@render children()}
</main>

<style>
    main {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        overflow: hidden;

        user-select: none;
        pointer-events: none;
    }
</style>