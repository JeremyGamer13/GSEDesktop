<script lang="ts">
    const props = $props();
</script>

<div class="message">
    {@render props.children?.()}
</div>

<style>
    .message {
        width: fit-content;
        margin: 8px;
        padding: 8px 16px;

        color: white;
        background: black;
        border: 1px solid white;
        font-family: monospace;
    }
</style>
