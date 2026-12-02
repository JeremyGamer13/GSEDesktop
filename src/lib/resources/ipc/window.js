import * as store from "svelte/store";
import { browser } from "$app/environment";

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
    // @ts-ignore Added by preload.js
    window.ipcWindow.onStateChange((state) => {
        minimized.set(state.minimized);
        maximized.set(state.maximized);
    });
}
