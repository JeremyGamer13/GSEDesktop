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

<div>
    <div>
        <button onclick={() => tabChange("actions")}>Actions</button>
        <button onclick={() => tabChange("config")}>Configuration</button>
    </div>
    <div>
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
</div>
