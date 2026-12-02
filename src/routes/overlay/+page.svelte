<script lang="ts">
    import { onMount, tick } from "svelte";

    import Message from "#lib/components/Overlay/Message.svelte";

    let regionArbitrary:HTMLDivElement = null;
    onMount(() => {
        
    });
</script>

<div class="region-arbitrary" bind:this={regionArbitrary}></div>
<div class="region-safe">
    <Message>GSEDesktop is enabled</Message>
    <Message>Press the keybind to open this window</Message>
    <Message>Press the keybind to close this window</Message>
</div>

<style>
    .region-arbitrary,
    .region-safe {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
    }
    .region-safe {
        z-index: 1000000;
    }
</style>