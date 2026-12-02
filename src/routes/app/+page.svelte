<script lang="ts">
    import { onMount } from "svelte";

    import * as gseConfig from "#lib/resources/gse/config.js";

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
<button>Open</button>
<button>Close</button>
<button>Reset</button>
<h1>Configuration</h1>
{configLoaded}
{JSON.stringify(config)}