import * as store from "svelte/store";
import { browser } from "$app/env";

export const minimized = store.writable(false);
export const maximized = store.writable(false);
export const minimize = async () => {
    // @ts-ignore Added by preload.js
    await window.ipcWindow.minimize();
}
export const maximizeToggle = async () => {
    // @ts-ignore Added by preload.js
    await window.ipcWindow.maximizeToggle();
}
export const close = async () => {
    // @ts-ignore Added by preload.js
    await window.ipcWindow.close();
}

if (browser) {
    window.addEventListener("gse-window-state-titlebar", (event) => {
        // @ts-ignore
        minimized.set(event.detail.minimized);
        // @ts-ignore
        maximized.set(event.detail.maximized);
    });
}
