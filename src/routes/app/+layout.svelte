<script lang="ts">
    let { children } = $props();
</script>

<svelte:head>
    <title>GSEDesktop</title>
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
        padding: 0;
        border: 0;
        margin: 0;

        background: #141;
        color: white;
        overflow: auto;
    }
</style>
