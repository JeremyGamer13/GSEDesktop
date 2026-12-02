<script lang="ts">
    import { onMount, tick } from "svelte";
    
    // Components
    import Message from "#lib/components/Overlay/Message.svelte";
    
    import delay from "#lib/resources/delay.js";
    import * as InputName from "#lib/resources/input-name.js";
    import * as gseConfig from "#lib/resources/shared/gse/config.js";

    let messages = $state([]);
    const messageDisplay = async (text:string) => {
        const uuid = crypto.randomUUID();
        const message = { text, reference: uuid };

        // push to the DOM
        messages.push(message);
        await tick();
        
        // delete
        await delay(5000);
        const messageIdx = messages.findIndex(message => message.reference === uuid);
        if (messageIdx !== -1)
            messages.splice(messageIdx, 1);
    };
    const messageDisplayEvent = (event:CustomEvent) => {
        // NOTE: All other callers default to "" so here we can decide what to fallback to
        const text:string = event.detail || "Message";
        messageDisplay(text);
    };

    // TODO: Decide if we want to use HTML DOM stuff for this or use svelte dom management
    let regionArbitrary:HTMLDivElement = null;
    const regionArbitraryReset = () => {
        regionArbitrary.innerHTML = "";
        messageDisplay("Reset all overlays");
    };
    // TODO: Support this with types & stuff
    const regionArbitraryDisplay = (event) => {

    };
    onMount(() => {
        window.addEventListener("gse-overlay-reset", regionArbitraryReset);
        window.addEventListener("gse-overlay-message", messageDisplayEvent);
        window.addEventListener("gse-overlay-display", regionArbitraryDisplay);
        
        messageDisplay("GSEDesktop has started");
        gseConfig.read().then(config => {
            messageDisplay(`Press ${InputName.combineInputs(config.keybindOverlayOpen)} to open this window`);
            messageDisplay(`Press ${InputName.combineInputs(config.keybindOverlayClose)} to close this window`);
            messageDisplay(`Press ${InputName.combineInputs(config.keybindConfigOpen)} to open configuration`);
        });
        return () => {
            window.removeEventListener("gse-overlay-reset", regionArbitraryReset);
            window.removeEventListener("gse-overlay-message", messageDisplayEvent);
            window.removeEventListener("gse-overlay-display", regionArbitraryDisplay);
        };
    });
</script>

<div class="region-arbitrary" bind:this={regionArbitrary}></div>
<div class="region-safe">
    {#each messages as message}
        <Message>{message.text}</Message>
    {/each}
</div>

<style>
    .region-arbitrary,
    .region-safe {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        overflow: hidden;
    }
    .region-safe {
        z-index: 1000000;
    }
</style>