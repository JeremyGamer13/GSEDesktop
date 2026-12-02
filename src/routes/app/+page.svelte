<script lang="ts">
    import { onMount } from "svelte";

    import * as gseOverlay from "#lib/resources/app/gse/overlay.js";
    import * as gseConfig from "#lib/resources/shared/gse/config.js";

    let config = $derived({});
    let configLoaded = $state(false);
    const configReload = async () => {
        configLoaded = false;
        config = await gseConfig.read();
        configLoaded = true;
    };
    onMount(configReload);
</script>

<h1>Overlay</h1>
<button onclick={() => gseOverlay.create()}>Open</button>
<button onclick={() => gseOverlay.kill()}>Close</button>
<button onclick={() => gseOverlay.reset()}>Reset</button>
<h1>Configuration</h1>
{configLoaded}
{JSON.stringify(config)}