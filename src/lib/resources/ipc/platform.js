import { browser } from "$app/env";

/** @ts-ignore Added by preload.js @type {NodeJS.Platform} */
// NOTE: Using linux default on builds because its the platform with the least assumptions allowed
export const platform = browser ? window.ipcPlatform.platform : "linux";
/** @ts-ignore Added by preload.js @type {NodeJS.Architecture} */
export const arch = browser ? window.ipcPlatform.arch : "x64";
