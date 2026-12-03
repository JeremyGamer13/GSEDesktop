<script lang="ts">
    import { onMount } from "svelte";

    import * as gseOverlay from "#lib/resources/app/gse/overlay.js";
    import * as gseConfig from "#lib/resources/shared/gse/config.js";

    let tabCurrent = $state("actions");
    const tabChange = (newTab:string) => {
        tabCurrent = newTab;
    };

    let config = $derived({});
    let configLoaded = $state(false);
    const configReload = async () => {
        configLoaded = false;
        config = await gseConfig.read();
        configLoaded = true;
    };
    onMount(configReload);
</script>

<main>
    <div class="config-header">
        <button onclick={() => tabChange("actions")}>Actions</button>
        <button onclick={() => tabChange("config")}>Configuration</button>
    </div>
    <div class="config-tab">
        {#if tabCurrent === "actions"}
            <h1>Actions</h1>
            <button onclick={() => gseOverlay.create()}>Open</button>
            <button onclick={() => gseOverlay.kill()}>Close</button>
            <button onclick={() => gseOverlay.reset()}>Reset</button>
        {:else if tabCurrent === "config"}
            <h1>Configuration</h1>
            {configLoaded}
            {JSON.stringify(config)}
        {/if}
    </div>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
    }

    .config-header {
        width: 100%;
        height: calc(32px - 1px);

        display: flex;
        flex-direction: row;
        
        border-bottom: 1px solid white;
    }
    .config-header button {
        height: 100%;
        padding: 0 8px;
        border: 0;
        margin: 0;

        color: white;
        background: transparent;
        border-right: 1px solid white;
        font-weight: bold;
        
        cursor: pointer;
    }
    .config-header button:active {
        filter: brightness(0.75);
    }

    .config-tab {
        width: 100%;
        height: calc(100% - 32px);
    }
</style>
